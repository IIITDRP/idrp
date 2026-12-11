
package com.idrp.backend;

import com.idrp.backend.entity.OtpPurpose;
import com.idrp.backend.service.OtpDeliveryService;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;

@SpringBootTest(properties = "management.health.mail.enabled=false")
@ActiveProfiles("test")
@Import(TestcontainersConfiguration.class)
class OtpEmailTest {

    @Autowired
    private OtpDeliveryService otpDeliveryService;

    @MockitoBean
    private JavaMailSender mailSender;

    @Test
    void shouldSendTestEmail() {

        otpDeliveryService.sendOtp(
                OtpPurpose.EMAIL,
                "test@example.com",
                "123456"
        );

        verify(mailSender).send(any(SimpleMailMessage.class));
    }
}
