#!/usr/bin/env bash
set -Eeuo pipefail

REF="${1:-origin/main}"

REPO=/opt/idrp/repo
BACKEND=/opt/idrp/backend
FRONTEND=/opt/idrp/frontend
RELEASES_BACKEND="$BACKEND/releases"
RELEASES_FRONTEND="$FRONTEND/releases"
BUILD_ROOT=/opt/idrp/builds
LOCK_FILE=/opt/idrp/.deploy.lock
PREVIOUS_RELEASE_FILE=/opt/idrp/previous-good-release

exec 9>"$LOCK_FILE"
if ! flock -n 9; then
    echo "ERROR: Another deployment or rollback is running." >&2
    exit 1
fi

WORKTREE=""
BACKEND_SWITCHED=0
DEPLOYMENT_COMMITTED=0

switch_link() {
    local target="$1"
    local link="$2"
    local temporary="${link}.new"

    rm -f "$temporary"
    ln -s "$target" "$temporary"
    mv -Tf "$temporary" "$link"
}

restart_backend() {
    sudo /usr/bin/systemctl restart idrp-backend
}

wait_for_health() {
    for _ in $(seq 1 60); do
        if curl -fsS http://127.0.0.1:8080/actuator/health \
            | grep -q '"status"[[:space:]]*:[[:space:]]*"UP"'; then
            return 0
        fi
        sleep 2
    done
    return 1
}

OLD_BACKEND=$(readlink -f "$BACKEND/current.jar" || true)
OLD_FRONTEND=$(readlink -f "$FRONTEND/current" || true)

if [[ -z "$OLD_BACKEND" || -z "$OLD_FRONTEND" ]] \
    || [[ ! -f "$OLD_BACKEND" || ! -d "$OLD_FRONTEND" ]]; then
    echo "ERROR: Existing production release is invalid." >&2
    exit 1
fi

if [[ "$OLD_BACKEND" != "$RELEASES_BACKEND/"* ]] \
    || [[ "$OLD_FRONTEND" != "$RELEASES_FRONTEND/"* ]]; then
    echo "ERROR: Current release is outside the expected release directories." >&2
    exit 1
fi

OLD_NAME=$(basename "$OLD_BACKEND" .jar)
OLD_PREVIOUS_MARKER=""
OLD_PREVIOUS_MARKER_EXISTS=0

if [[ -f "$PREVIOUS_RELEASE_FILE" ]]; then
    OLD_PREVIOUS_MARKER_EXISTS=1
    OLD_PREVIOUS_MARKER=$(cat "$PREVIOUS_RELEASE_FILE")
fi

if [[ "$(basename "$OLD_FRONTEND")" != "$OLD_NAME" ]]; then
    echo "ERROR: Current backend and frontend releases do not match." >&2
    exit 1
fi

cleanup() {
    local status=$?
    trap - EXIT INT TERM HUP
    set +e

    if (( status != 0 && BACKEND_SWITCHED == 1 && DEPLOYMENT_COMMITTED == 0 )); then
        echo "ERROR: Deployment interrupted or failed. Restoring previous release..." >&2

        switch_link "$OLD_BACKEND" "$BACKEND/current.jar"
        switch_link "$OLD_FRONTEND" "$FRONTEND/current"

        if (( OLD_PREVIOUS_MARKER_EXISTS == 1 )); then
            printf '%s\n' "$OLD_PREVIOUS_MARKER" > "$PREVIOUS_RELEASE_FILE.tmp"
            mv -f "$PREVIOUS_RELEASE_FILE.tmp" "$PREVIOUS_RELEASE_FILE"
        else
            rm -f "$PREVIOUS_RELEASE_FILE" "$PREVIOUS_RELEASE_FILE.tmp"
        fi

        if restart_backend && wait_for_health; then
            echo "Previous backend and frontend restored. Backend is healthy."
        else
            echo "CRITICAL: Automatic recovery failed. Check systemd and application logs." >&2
        fi
    fi

    cd "$REPO" || true

    if [[ -n "$WORKTREE" && -d "$WORKTREE" ]]; then
        git -C "$REPO" worktree remove --force "$WORKTREE" || true
    fi

    exit "$status"
}

trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
trap 'exit 129' HUP

echo "==> Fetching origin/main"
git -C "$REPO" fetch origin main --prune

COMMIT=$(git -C "$REPO" rev-parse --verify "${REF}^{commit}")
SHA=$(git -C "$REPO" rev-parse --short "$COMMIT")
STAMP=$(date +%Y%m%d-%H%M%S)
NAME="$STAMP-$SHA"

mkdir -p "$BUILD_ROOT"
WORKTREE="$BUILD_ROOT/$NAME"

if [[ -e "$WORKTREE" || -e "$RELEASES_BACKEND/$NAME.jar" || -e "$RELEASES_FRONTEND/$NAME" ]]; then
    echo "ERROR: Release name already exists. Retry after a moment." >&2
    exit 1
fi

echo "==> Creating isolated worktree for $SHA"
git -C "$REPO" worktree add --detach "$WORKTREE" "$COMMIT"

echo "==> Building backend"
cd "$WORKTREE/idrp-backend"

if [[ "${SKIP_TESTS:-0}" == "1" ]]; then
    bash ./mvnw -B -q -DskipTests package
else
    bash ./mvnw -B -q package
fi

shopt -s nullglob
JARS=(target/idrp-backend-*.jar)

if [[ ${#JARS[@]} -ne 1 ]]; then
    echo "ERROR: Expected exactly one backend JAR; found ${#JARS[@]}." >&2
    exit 1
fi

mkdir -p "$RELEASES_BACKEND"
cp "${JARS[0]}" "$RELEASES_BACKEND/$NAME.jar"

echo "==> Building frontend"
cd "$WORKTREE/idrp-frontend"

npm ci --no-audit --no-fund

if [[ -f /etc/idrp/frontend.env ]]; then
    set -a
    source /etc/idrp/frontend.env
    set +a
fi

npm run build </dev/null

if [[ ! -d dist || -z "$(find dist -mindepth 1 -maxdepth 1 -print -quit)" ]]; then
    echo "ERROR: Frontend build output is missing or empty." >&2
    exit 1
fi

mkdir -p "$RELEASES_FRONTEND/$NAME"
cp -r dist/. "$RELEASES_FRONTEND/$NAME/"

echo "==> Switching backend to $NAME"
switch_link "$RELEASES_BACKEND/$NAME.jar" "$BACKEND/current.jar"
BACKEND_SWITCHED=1

echo "==> Restarting backend and checking health"
if ! restart_backend || ! wait_for_health; then
    echo "ERROR: New backend did not become healthy." >&2
    exit 1
fi

echo "==> Switching frontend to $NAME"
switch_link "$RELEASES_FRONTEND/$NAME" "$FRONTEND/current"

printf '%s\n' "$OLD_NAME" > "$PREVIOUS_RELEASE_FILE.tmp"
mv -f "$PREVIOUS_RELEASE_FILE.tmp" "$PREVIOUS_RELEASE_FILE"

DEPLOYMENT_COMMITTED=1

echo "======================================"
echo "Deployment successful"
echo "Release: $NAME"
echo "Commit:  $SHA"
echo "Previous release: $OLD_NAME"
echo "======================================"
