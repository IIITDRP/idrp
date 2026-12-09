
package com.idrp.backend.repository;

import com.idrp.backend.entity.UserSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserSessionRepository
        extends JpaRepository<UserSession, Long> {

    List<UserSession> findByUserId(Long userId);

    List<UserSession> findByUserIdAndRevokedFalse(Long userId);

    Optional<UserSession> findByTokenHash(String tokenHash);

    boolean existsByTokenHashAndRevokedFalse(String tokenHash);
}
