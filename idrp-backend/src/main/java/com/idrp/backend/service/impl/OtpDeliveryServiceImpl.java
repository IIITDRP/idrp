
package com.idrp.backend.service.impl;

import com.idrp.backend.config.OtpPolicy;
import com.idrp.backend.entity.OtpPurpose;
import com.idrp.backend.service.OtpDeliveryService;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OtpDeliveryServiceImpl implements OtpDeliveryService {

    private final JavaMailSender mailSender;
    private final Msg91SmsClient msg91SmsClient;
    private final OtpPolicy otpPolicy;

    @Value("${app.otp.email.from}")
    private String senderEmail;

    @Override
    public void sendOtp(
            OtpPurpose purpose,
            String destination,
            String otp) {

        if (purpose == OtpPurpose.EMAIL) {
            sendEmailOtp(destination, otp);
            return;
        }

        if (purpose == OtpPurpose.MOBILE) {
            msg91SmsClient.sendOtp(destination, otp);
            return;
        }

        throw new IllegalArgumentException(
                "Unsupported OTP delivery purpose."
        );
    }

    private void sendEmailOtp(String destination, String otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(senderEmail);
        message.setTo(destination);
        message.setSubject("IDRP Account Verification");

        message.setText(
                "Hello,\n\n"
                + "Your IDRP account verification OTP is: "
                + otp
                + "\n\n"
                + "This OTP is valid for "
                + otpPolicy.getExpiryMinutes()
                + " minutes."
                + "\n"
                + "Do not share this OTP with anyone."
                + "\n\n"
                + "Regards,\nIDRP Team"
        );

        mailSender.send(message);
    }
}
