
package com.idrp.backend.dto.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterUserRequestDto {

    @NotBlank(message = "Full name is required")
    @Size(max = 255, message = "Full name cannot exceed 255 characters")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    @Size(max = 255, message = "Email cannot exceed 255 characters")
    private String email;

    @NotBlank(message = "Mobile number is required")
    @Size(max = 20, message = "Mobile number cannot exceed 20 characters")
    private String mobile;

    @NotBlank(message = "Password is required")
    @Size(min = 8, max = 128,
          message = "Password must contain between 8 and 128 characters")
    private String password;

    @NotBlank(message = "Please select a persona")
    @Size(max = 50, message = "Persona code cannot exceed 50 characters")
    private String personaCode;
}
