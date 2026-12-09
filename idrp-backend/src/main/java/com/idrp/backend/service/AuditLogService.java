
package com.idrp.backend.service;

import com.idrp.backend.dto.auditlog.AuditLogResponseDto;
import com.idrp.backend.entity.AuditLog;

import org.springframework.data.domain.Page;

public interface AuditLogService {

    // Retrieve audit records with pagination
    Page<AuditLogResponseDto> getAllAuditLogs(int page, int size);

    // Record a new audit event
    void saveAuditLog(AuditLog auditLog);
}
