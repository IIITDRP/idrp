
package com.idrp.backend.service.impl;

import com.idrp.backend.dto.auditlog.AuditLogResponseDto;
import com.idrp.backend.entity.AuditLog;
import com.idrp.backend.repository.AuditLogRepository;
import com.idrp.backend.service.AuditLogService;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuditLogServiceImpl implements AuditLogService {

    private final AuditLogRepository auditLogRepository;

    // Retrieve audit records with pagination
    @Override
    @Transactional(readOnly = true)
    public Page<AuditLogResponseDto> getAllAuditLogs(int page, int size) {

        if (page < 0) {
            throw new IllegalArgumentException(
                    "Page number cannot be negative"
            );
        }

        if (size < 1 || size > 100) {
            throw new IllegalArgumentException(
                    "Page size must be between 1 and 100"
            );
        }

        Pageable pageable = PageRequest.of(page, size);

        return auditLogRepository
                .findAllByOrderByTimestampDesc(pageable)
                .map(this::mapToResponseDto);
    }

    // Save a new audit event
    @Override
    @Transactional
    public void saveAuditLog(AuditLog auditLog) {

        if (auditLog == null) {
            throw new IllegalArgumentException(
                    "Audit log cannot be null"
            );
        }

        auditLogRepository.save(auditLog);
    }

    // Convert entity into response DTO
    private AuditLogResponseDto mapToResponseDto(AuditLog auditLog) {

        return AuditLogResponseDto.builder()

                .id(auditLog.getId())

                // Legacy Admin information
                .adminId(auditLog.getAdminId())
                .adminEmail(auditLog.getAdminEmail())

                // New identity information
                .actorUserId(auditLog.getActorUserId())
                .activePersonaCode(auditLog.getActivePersonaCode())
                .activeStaffRoleCode(auditLog.getActiveStaffRoleCode())

                // Action information
                .action(auditLog.getAction())
                .entityType(auditLog.getEntityType())
                .entityId(auditLog.getEntityId())

                // Timestamp and request information
                .timestamp(auditLog.getTimestamp())
                .ipAddress(auditLog.getIpAddress())
                .userAgent(auditLog.getUserAgent())
                .deviceInfo(auditLog.getDeviceInfo())

                // Before and after snapshots
                .beforeValue(auditLog.getBeforeValue())
                .afterValue(auditLog.getAfterValue())

                .build();
    }
}
