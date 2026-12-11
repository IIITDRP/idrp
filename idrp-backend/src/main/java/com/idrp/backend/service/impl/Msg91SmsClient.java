
package com.idrp.backend.service.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.idrp.backend.config.Msg91Properties;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class Msg91SmsClient {

    private final Msg91Properties properties;
    private final RestClient.Builder restClientBuilder;

    public void sendOtp(String destination, String otp) {

        if (!properties.isEnabled()) {
            throw new IllegalStateException(
                    "MSG91 SMS delivery is currently disabled."
            );
        }

        if (isBlank(properties.getAuthKey())
                || isBlank(properties.getTemplateId())) {
            throw new IllegalStateException(
                    "MSG91 Auth Key and Template ID must be configured."
            );
        }

        String mobile = normalizeMobile(destination);

        Map<String, Object> recipient = new LinkedHashMap<>();
        recipient.put("mobiles", mobile);
        recipient.put(properties.getOtpVariableName(), otp);

        Map<String, Object> requestBody = new LinkedHashMap<>();
        requestBody.put("template_id", properties.getTemplateId());
        requestBody.put("recipients", List.of(recipient));

        RestClient client = restClientBuilder
                .baseUrl(properties.getBaseUrl())
                .build();

        JsonNode response = client.post()
                .uri("/api/v5/flow")
                .contentType(MediaType.APPLICATION_JSON)
                .accept(MediaType.APPLICATION_JSON)
                .header("authkey", properties.getAuthKey())
                .body(requestBody)
                .retrieve()
                .body(JsonNode.class);

        if (response == null
                || !response.has("type")
                || !"success".equalsIgnoreCase(
                        response.path("type").asText()
                )) {
            throw new IllegalStateException(
                    "MSG91 did not confirm successful SMS submission."
            );
        }
    }

    private String normalizeMobile(String destination) {

        if (isBlank(destination)) {
            throw new IllegalArgumentException(
                    "Mobile number is required."
            );
        }

        String digits = destination.replaceAll("\\D", "");
        String countryCode = properties.getCountryCode();

        if (isBlank(countryCode)) {
            throw new IllegalStateException(
                    "MSG91 country code is not configured."
            );
        }

        if (digits.startsWith(countryCode)) {
            return digits;
        }

        return countryCode + digits;
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}
