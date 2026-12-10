
package com.idrp.backend.repository;

import com.idrp.backend.entity.OtpChallenge;
import com.idrp.backend.entity.OtpPurpose;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Repository
public interface OtpChallengeRepository
        extends JpaRepository<OtpChallenge, Long> {

    List<OtpChallenge> findByUserIdAndPurposeOrderByCreatedAtDesc(
            Long userId,
            OtpPurpose purpose
    );

    Optional<OtpChallenge> findFirstByUserIdAndPurposeAndVerifiedFalseOrderByCreatedAtDesc(
            Long userId,
            OtpPurpose purpose
    );

    List<OtpChallenge> findByUserId(Long userId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<OtpChallenge> findFirstByUserIdAndPurposeOrderByCreatedAtDesc(
            Long userId,
            OtpPurpose purpose
    );

    long countByUserIdAndPurposeAndCreatedAtAfter(
            Long userId,
            OtpPurpose purpose,
            Instant createdAt
    );

    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("""
        UPDATE OtpChallenge o
        SET o.expiresAt = :now
        WHERE o.user.id = :userId
          AND o.purpose = :purpose
          AND o.verified = false
          AND o.expiresAt > :now
        """)
    int invalidatePreviousOtps(
            @Param("userId") Long userId,
            @Param("purpose") OtpPurpose purpose,
            @Param("now") Instant now
    );
}
