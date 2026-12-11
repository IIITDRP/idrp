
package com.idrp.backend.service;

import com.idrp.backend.entity.OtpPurpose;

public interface OtpService {

    void sendOtp(Long userId, OtpPurpose purpose);

    boolean verifyOtp(
            Long userId,
            OtpPurpose purpose,
            String otp
    );
}
