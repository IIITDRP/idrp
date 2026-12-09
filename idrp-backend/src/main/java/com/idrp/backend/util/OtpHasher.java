
package com.idrp.backend.util;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.util.Base64;
import java.util.HexFormat;

@Component
public class OtpHasher {

    private static final String ALGORITHM = "HmacSHA256";

    private final SecretKeySpec secretKey;

    public OtpHasher(
            @Value("${app.otp.hmac-secret}") String secret
    ) {
        try {
            byte[] keyBytes = Base64.getDecoder().decode(secret);

            if (keyBytes.length < 32) {
                throw new IllegalArgumentException(
                        "OTP HMAC secret must contain at least 32 bytes"
                );
            }

            this.secretKey = new SecretKeySpec(
                    keyBytes,
                    ALGORITHM
            );

        } catch (IllegalArgumentException e) {
            throw new IllegalStateException(
                    "Invalid OTP HMAC secret configuration", e
            );
        }
    }

    public String hash(String otp) {
        try {
            Mac mac = Mac.getInstance(ALGORITHM);
            mac.init(secretKey);

            byte[] hash = mac.doFinal(
                    otp.getBytes(StandardCharsets.UTF_8)
            );

            return HexFormat.of().formatHex(hash);

        } catch (GeneralSecurityException e) {
            throw new IllegalStateException(
                    "Unable to hash OTP", e
            );
        }
    }
}
