
package com.idrp.backend.dto.user;

import com.idrp.backend.entity.OtpPurpose;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SendOtpRequestDto {

    @NotNull(message = "OTP purpose is required")
    private OtpPurpose purpose;
}
