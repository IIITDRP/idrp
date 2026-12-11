
package com.idrp.backend.service.impl;

import com.idrp.backend.config.OtpPolicy;
import com.idrp.backend.entity.OtpChallenge;
import com.idrp.backend.entity.OtpPurpose;
import com.idrp.backend.entity.PersonaAssignmentStatus;
import com.idrp.backend.entity.User;
import com.idrp.backend.entity.UserAccountStatus;
import com.idrp.backend.entity.UserPersonaAssignment;
import com.idrp.backend.repository.OtpChallengeRepository;
import com.idrp.backend.repository.UserPersonaAssignmentRepository;
import com.idrp.backend.repository.UserRepository;
import com.idrp.backend.service.OtpDeliveryService;
import com.idrp.backend.service.OtpService;
import com.idrp.backend.util.OtpHasher;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@Transactional
public class OtpServiceImpl implements OtpService {

    private final OtpChallengeRepository otpRepository;
    private final UserRepository userRepository;
    private final UserPersonaAssignmentRepository assignmentRepository;
    private final OtpHasher otpHasher;
    private final OtpDeliveryService otpDeliveryService;
    private final OtpPolicy otpPolicy;

    private final SecureRandom secureRandom = new SecureRandom();

    public OtpServiceImpl(
            OtpChallengeRepository otpRepository,
            UserRepository userRepository,
            UserPersonaAssignmentRepository assignmentRepository,
            OtpHasher otpHasher,
            OtpDeliveryService otpDeliveryService,
            OtpPolicy otpPolicy) {

        this.otpRepository = otpRepository;
        this.userRepository = userRepository;
        this.assignmentRepository = assignmentRepository;
        this.otpHasher = otpHasher;
        this.otpDeliveryService = otpDeliveryService;
        this.otpPolicy = otpPolicy;
    }

    @Override
    public void sendOtp(Long userId, OtpPurpose purpose) {
    User user = userRepository.findByIdForUpdate(userId)
        .orElseThrow(() ->
                new IllegalArgumentException("User not found"));

        String destination = getDestination(user, purpose);

        Instant now = Instant.now();

        // Check resend cooldown
        otpRepository
                .findFirstByUserIdAndPurposeOrderByCreatedAtDesc(
                        userId, purpose)
                .ifPresent(latest -> {

                    Instant cooldownEnd = latest.getCreatedAt()
                            .plus(
                                    otpPolicy.getResendCooldownSeconds(),
                                    ChronoUnit.SECONDS
                            );

                    if (now.isBefore(cooldownEnd)) {
                        throw new IllegalStateException(
                                "Please wait before requesting another OTP");
                    }
                });

        // Check hourly request limit
        Instant oneHourAgo = now.minus(1, ChronoUnit.HOURS);

        long requestCount =
                otpRepository.countByUserIdAndPurposeAndCreatedAtAfter(
                        userId, purpose, oneHourAgo);

        if (requestCount >= otpPolicy.getMaxRequestsPerHour()) {
            throw new IllegalStateException(
                    "OTP request limit exceeded. Try again later.");
        }

        // Invalidate previous unverified OTP challenges
        otpRepository.invalidatePreviousOtps(
                userId, purpose, now);

        // Generate OTP using SecureRandom
        int otpLength = otpPolicy.getLength();

        int otpBound = (int) Math.pow(10, otpLength);

        String otp = String.format(
                "%0" + otpLength + "d",
                secureRandom.nextInt(otpBound)
        );

        // Store only the HMAC hash
        OtpChallenge challenge = OtpChallenge.builder()
                .user(user)
                .purpose(purpose)
                .destination(destination)
                .otpHash(otpHasher.hash(otp))
                .expiresAt(now.plus(
                        otpPolicy.getExpiryMinutes(),
                        ChronoUnit.MINUTES))
                .failedAttempts(0)
                .verified(false)
                .createdAt(now)
                .build();

        otpRepository.save(challenge);

        // Deliver OTP through configured provider
        otpDeliveryService.sendOtp(purpose, destination, otp);
    }

    @Override
    public boolean verifyOtp(
            Long userId,
            OtpPurpose purpose,
            String otp) {

        int otpLength = otpPolicy.getLength();

        if (otp == null ||
                !otp.matches("\\d{" + otpLength + "}")) {
            return false;
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        // Retrieve latest challenge
        OtpChallenge challenge = otpRepository
                .findFirstByUserIdAndPurposeOrderByCreatedAtDesc(
                        userId, purpose)
                .orElseThrow(() ->
                        new IllegalStateException(
                                "No OTP verification found"));

        // Prevent OTP reuse
        if (Boolean.TRUE.equals(challenge.getVerified())) {
            throw new IllegalStateException(
                    "This OTP has already been used");
        }

        Instant now = Instant.now();

        // Check destination has not changed
        String currentDestination = getDestination(user, purpose);

        if (!currentDestination.equals(challenge.getDestination())) {
            throw new IllegalStateException(
                    "OTP destination has changed. Request a new OTP.");
        }

        // Check expiry
        if (!now.isBefore(challenge.getExpiresAt())) {
            throw new IllegalStateException("OTP has expired");
        }

        // Check maximum attempts
        if (challenge.getFailedAttempts()
                >= otpPolicy.getMaxAttempts()) {

            throw new IllegalStateException(
                    "Maximum OTP verification attempts exceeded");
        }

        // Compare submitted OTP hash
        String submittedHash = otpHasher.hash(otp);

        if (!constantTimeEquals(
                challenge.getOtpHash(), submittedHash)) {

            challenge.setFailedAttempts(
                    challenge.getFailedAttempts() + 1);

            otpRepository.save(challenge);

            return false;
        }

        // Mark OTP as verified
        challenge.setVerified(true);
        challenge.setVerifiedAt(now);

        // Update contact verification status
        if (purpose == OtpPurpose.EMAIL) {
            user.setEmailVerified(true);
        } else if (purpose == OtpPurpose.MOBILE) {
            user.setMobileVerified(true);
        }

        userRepository.save(user);
        otpRepository.save(challenge);

        // Activate eligible personas after both verifications
        activateEligiblePersonas(user, now);

        return true;
    }

    private void activateEligiblePersonas(User user, Instant now) {

        boolean emailVerified =
                Boolean.TRUE.equals(user.getEmailVerified());

        boolean mobileVerified =
                Boolean.TRUE.equals(user.getMobileVerified());

        if (!emailVerified || !mobileVerified) {
            return;
        }

        // Activate the account after both contacts are verified
        user.setAccountStatus(UserAccountStatus.ACTIVE);
        userRepository.save(user);

        List<UserPersonaAssignment> pendingAssignments =
                assignmentRepository.findByUserIdAndStatus(
                        user.getId(),
                        PersonaAssignmentStatus.PENDING
                );

        for (UserPersonaAssignment assignment : pendingAssignments) {

            boolean approvalRequired =
                    Boolean.TRUE.equals(
                            assignment.getPersona().getRequiresApproval());

            // Approval-required personas remain pending
            if (approvalRequired) {
                continue;
            }

            assignment.setStatus(PersonaAssignmentStatus.ACTIVE);
            assignment.setDecidedAt(now);
        }

        List<UserPersonaAssignment> activatedAssignments =
                pendingAssignments.stream()
                        .filter(assignment ->
                                assignment.getStatus()
                                        == PersonaAssignmentStatus.ACTIVE)
                        .toList();

        assignmentRepository.saveAll(activatedAssignments);
    }

    private String getDestination(User user, OtpPurpose purpose) {

        if (purpose == OtpPurpose.EMAIL) {

            if (user.getEmail() == null ||
                    user.getEmail().isBlank()) {

                throw new IllegalStateException(
                        "User email is not available");
            }

            return user.getEmail();
        }

        if (purpose == OtpPurpose.MOBILE) {

            if (user.getMobile() == null ||
                    user.getMobile().isBlank()) {

                throw new IllegalStateException(
                        "User mobile number is not available");
            }

            return user.getMobile();
        }

        throw new IllegalArgumentException(
                "Unsupported OTP purpose");
    }

    private boolean constantTimeEquals(
            String first,
            String second) {

        if (first == null || second == null) {
            return false;
        }

        return MessageDigest.isEqual(
                first.getBytes(StandardCharsets.UTF_8),
                second.getBytes(StandardCharsets.UTF_8)
        );
    }
}
