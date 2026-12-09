
package com.idrp.backend.dto.user;

import lombok.*;

import java.time.Instant;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterUserResponseDto {

    private Long userId;

    private String fullName;

    private String email;

    private String mobile;

    private String accountStatus;

    private String personaCode;

    private String personaAssignmentStatus;

    private Instant registeredAt;

    private String registrationToken;

    private String message;
}
