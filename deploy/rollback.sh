#!/usr/bin/env bash
set -Eeuo pipefail

BACKEND=/opt/idrp/backend
FRONTEND=/opt/idrp/frontend
LOCK_FILE=/opt/idrp/.deploy.lock
PREVIOUS_RELEASE_FILE=/opt/idrp/previous-good-release

exec 9>"$LOCK_FILE"
if ! flock -n 9; then
    echo "ERROR: Another deployment or rollback is running." >&2
    exit 1
fi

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

if [[ ! -f "$PREVIOUS_RELEASE_FILE" ]]; then
    echo "ERROR: No previous successful release recorded." >&2
    exit 1
fi

PREVIOUS_NAME=$(cat "$PREVIOUS_RELEASE_FILE")
ORIGINAL_PREVIOUS_NAME="$PREVIOUS_NAME"

if [[ ! "$PREVIOUS_NAME" =~ ^[0-9]{8}-[0-9]{6}-[0-9a-f]+$ ]]; then
    echo "ERROR: Invalid previous release marker." >&2
    exit 1
fi

CURRENT_BACKEND=$(readlink -f "$BACKEND/current.jar" || true)
CURRENT_FRONTEND=$(readlink -f "$FRONTEND/current" || true)

if [[ -z "$CURRENT_BACKEND" || -z "$CURRENT_FRONTEND" ]]; then
    echo "ERROR: Current release symlinks are invalid." >&2
    exit 1
fi

CURRENT_NAME=$(basename "$CURRENT_BACKEND" .jar)

if [[ "$(basename "$CURRENT_FRONTEND")" != "$CURRENT_NAME" ]]; then
    echo "ERROR: Current backend and frontend releases do not match." >&2
    exit 1
fi

PREVIOUS_JAR="$BACKEND/releases/$PREVIOUS_NAME.jar"
PREVIOUS_WEB="$FRONTEND/releases/$PREVIOUS_NAME"

if [[ ! -f "$PREVIOUS_JAR" || ! -d "$PREVIOUS_WEB" ]]; then
    echo "ERROR: Previous release files are missing." >&2
    exit 1
fi

SWITCHED=0
COMMITTED=0

cleanup() {
    local status=$?
    trap - EXIT INT TERM HUP
    set +e

    if (( status != 0 && SWITCHED == 1 && COMMITTED == 0 )); then
        echo "ERROR: Rollback interrupted. Restoring original release..." >&2

        switch_link "$CURRENT_BACKEND" "$BACKEND/current.jar"
        switch_link "$CURRENT_FRONTEND" "$FRONTEND/current"

        printf '%s\n' "$ORIGINAL_PREVIOUS_NAME" > "$PREVIOUS_RELEASE_FILE.tmp"
        mv -f "$PREVIOUS_RELEASE_FILE.tmp" "$PREVIOUS_RELEASE_FILE"

        if restart_backend && wait_for_health; then
            echo "Original release restored and healthy."
        else
            echo "CRITICAL: Original release recovery failed." >&2
        fi
    fi

    exit "$status"
}

trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
trap 'exit 129' HUP

echo "==> Rolling back to $PREVIOUS_NAME"

switch_link "$PREVIOUS_JAR" "$BACKEND/current.jar"
SWITCHED=1

if ! restart_backend || ! wait_for_health; then
    echo "ERROR: Previous backend failed health check." >&2
    exit 1
fi

switch_link "$PREVIOUS_WEB" "$FRONTEND/current"

printf '%s\n' "$CURRENT_NAME" > "$PREVIOUS_RELEASE_FILE.tmp"
mv -f "$PREVIOUS_RELEASE_FILE.tmp" "$PREVIOUS_RELEASE_FILE"

COMMITTED=1

echo "Rollback successful: $PREVIOUS_NAME"
