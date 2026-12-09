package com.idrp.backend.service.impl;

import com.idrp.backend.dto.user.RegisterUserRequestDto;
import com.idrp.backend.dto.user.RegisterUserResponseDto;
import com.idrp.backend.entity.Persona;
import com.idrp.backend.entity.PersonaAssignmentStatus;
import com.idrp.backend.entity.User;
import com.idrp.backend.entity.UserAccountStatus;
import com.idrp.backend.entity.UserPersonaAssignment;
import com.idrp.backend.repository.PersonaRepository;
import com.idrp.backend.repository.UserPersonaAssignmentRepository;
import com.idrp.backend.repository.UserRepository;
import com.idrp.backend.service.JwtService;
import com.idrp.backend.service.UserRegistrationService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class UserRegistrationServiceImpl implements UserRegistrationService {

    private final UserRepository userRepository;
    private final PersonaRepository personaRepository;
    private final UserPersonaAssignmentRepository assignmentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Override
    @Transactional
    public RegisterUserResponseDto registerUser(
            RegisterUserRequestDto requestDto) {

        // 1. Normalize registration details
        String email = requestDto.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        String mobile = requestDto.getMobile().trim();

        // 2. Check duplicate email
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "An account with this email already exists.");
        }

        // 3. Check duplicate mobile
        if (userRepository.existsByMobile(mobile)) {
            throw new IllegalArgumentException(
                    "An account with this mobile number already exists.");
        }

        // 4. Find an active persona
        String personaCode = requestDto.getPersonaCode()
                .trim()
                .toUpperCase(Locale.ROOT);

        Persona persona = personaRepository
                .findByCodeAndActiveTrue(personaCode)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Selected persona is invalid or inactive."));

        // 5. Prevent self-registration for invitation-only personas
        if (Boolean.TRUE.equals(persona.getInvitationOnly())) {
            throw new IllegalArgumentException(
                    "This persona requires a valid invitation.");
        }

        // 6. Create user account
        User user = User.builder()
                .fullName(requestDto.getFullName().trim())
                .email(email)
                .mobile(mobile)
                .passwordHash(passwordEncoder.encode(
                        requestDto.getPassword()))
                .emailVerified(false)
                .mobileVerified(false)
                .accountStatus(UserAccountStatus.PENDING_VERIFICATION)
                .failedLoginAttempts(0)
                .build();

        User savedUser = userRepository.save(user);

        // 7. Create initial persona assignment
        UserPersonaAssignment assignment =
                UserPersonaAssignment.builder()
                        .user(savedUser)
                        .persona(persona)
                        .status(PersonaAssignmentStatus.PENDING)
                        .build();

        UserPersonaAssignment savedAssignment =
                assignmentRepository.save(assignment);

        // 8. Generate temporary registration token
        String registrationToken =
                jwtService.generateRegistrationToken(savedUser);

        // 9. Return registration response
        return RegisterUserResponseDto.builder()
                .userId(savedUser.getId())
                .fullName(savedUser.getFullName())
                .email(savedUser.getEmail())
                .mobile(savedUser.getMobile())
                .accountStatus(savedUser.getAccountStatus().name())
                .personaCode(persona.getCode())
                .personaAssignmentStatus(
                        savedAssignment.getStatus().name())
                .registeredAt(savedUser.getCreatedAt())
                .registrationToken(registrationToken)
                .message(
                        "Registration submitted. Please verify your email and mobile number.")
                .build();
    }
}