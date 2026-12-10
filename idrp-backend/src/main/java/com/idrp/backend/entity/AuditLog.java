
package com.idrp.backend.entity;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.time.ZoneId;

@Entity
@Table(name = "audit_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuditLog {

    private static final ZoneId AUDIT_TIME_ZONE =
            ZoneId.of("Asia/Kolkata");

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Existing legacy Admin information
    @Column(name = "admin_id")
    private Long adminId;

    @Column(name = "admin_email", length = 150)
    private String adminEmail;

    // New common user identity information
    @Column(name = "actor_user_id")
    private Long actorUserId;

    @Column(name = "active_persona_code", length = 50)
    private String activePersonaCode;

    @Column(name = "active_staff_role_code", length = 60)
    private String activeStaffRoleCode;

    // Action information
    @Column(nullable = false, length = 20)
    private String action;

    @Column(name = "entity_type", nullable = false, length = 60)
    private String entityType;

    @Column(name = "entity_id", length = 40)
    private String entityId;

    // Existing timestamp column: timestamp without timezone
    @Column(nullable = false, updatable = false)
    private LocalDateTime timestamp;

    // Request and device information
    @Column(name = "ip_address", length = 60)
    private String ipAddress;

    @Column(name = "user_agent", length = 500)
    private String userAgent;

    @Column(name = "device_info", columnDefinition = "TEXT")
    private String deviceInfo;

    // Before and after snapshots stored as PostgreSQL JSONB
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "before_value", columnDefinition = "jsonb")
    private JsonNode beforeValue;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "after_value", columnDefinition = "jsonb")
    private JsonNode afterValue;

    @PrePersist
    public void prePersist() {
        if (timestamp == null) {
            timestamp = LocalDateTime.now(AUDIT_TIME_ZONE);
        }
    }
}
