
package com.idrp.backend.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Component
@ConfigurationProperties(prefix = "app.sms.msg91")
public class Msg91Properties {

    private boolean enabled = false;

    private String baseUrl = "https://control.msg91.com";

    private String authKey = "";

    private String templateId = "";

    private String countryCode = "91";

    private String otpVariableName = "VAR1";

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }

    public String getBaseUrl() {
        return baseUrl;
    }

    public void setBaseUrl(String baseUrl) {
        this.baseUrl = baseUrl;
    }

    public String getAuthKey() {
        return authKey;
    }

    public void setAuthKey(String authKey) {
        this.authKey = authKey;
    }

    public String getTemplateId() {
        return templateId;
    }

    public void setTemplateId(String templateId) {
        this.templateId = templateId;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getOtpVariableName() {
        return otpVariableName;
    }

    public void setOtpVariableName(String otpVariableName) {
        this.otpVariableName = otpVariableName;
    }
}
