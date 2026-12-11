
package com.idrp.backend.controller;

import com.idrp.backend.dto.user.SendOtpRequestDto;
import com.idrp.backend.dto.user.VerifyOtpRequestDto;
import com.idrp.backend.service.OtpService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/otp")
@RequiredArgsConstructor
public class OtpController {

    private final OtpService otpService;

    @PostMapping("/send")
    public ResponseEntity<String> sendOtp(
            @Valid @RequestBody SendOtpRequestDto request,
            Authentication authentication) {

        Long userId = extractUserId(authentication);

        otpService.sendOtp(userId, request.getPurpose());

        return ResponseEntity.ok(
                "OTP sent successfully"
        );
    }

    @PostMapping("/verify")
    public ResponseEntity<String> verifyOtp(
            @Valid @RequestBody VerifyOtpRequestDto request,
            Authentication authentication) {

        Long userId = extractUserId(authentication);

        boolean verified = otpService.verifyOtp(
                userId,
                request.getPurpose(),
                request.getOtp()
        );

        if (!verified) {
            return ResponseEntity.badRequest()
                    .body("Invalid OTP");
        }

        return ResponseEntity.ok(
                "OTP verified successfully"
        );
    }

    private Long extractUserId(Authentication authentication) {

        if (authentication == null ||
                authentication.getPrincipal() == null) {
            throw new IllegalStateException(
                    "Authenticated user not found");
        }

        Object principal = authentication.getPrincipal();

        if (principal instanceof com.idrp.backend.security.CustomUserDetails user) {
            return user.getUserId();
        }

        throw new IllegalStateException(
                "Unsupported authenticated user type");
    }
}
