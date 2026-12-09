
package com.idrp.backend.service;

import com.idrp.backend.entity.OtpPurpose;

public interface OtpDeliveryService {

    void sendOtp(
            OtpPurpose purpose,
            String destination,
            String otp
    );
}
