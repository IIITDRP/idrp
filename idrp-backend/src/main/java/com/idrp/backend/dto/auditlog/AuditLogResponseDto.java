
package com.idrp.backend.dto.auditlog;

import com.fasterxml.jackson.databind.JsonNode;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuditLogResponseDto {

    private Long id;

    // Legacy Admin information
    private Long adminId;
    private String adminEmail;

    // New identity information
    private Long actorUserId;
    private String activePersonaCode;
    private String activeStaffRoleCode;

    // Action information
    private String action;
    private String entityType;
    private String entityId;

    // Timestamp and request information
    private LocalDateTime timestamp;
    private String ipAddress;
    private String userAgent;
    private String deviceInfo;

    // Before and after snapshots
    private JsonNode beforeValue;
    private JsonNode afterValue;
}
