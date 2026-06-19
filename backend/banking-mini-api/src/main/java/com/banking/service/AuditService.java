package com.banking.service;

import com.banking.dto.AuditLogResponse;
import java.util.List;

public interface AuditService {
    void log(String action, String performedBy, String details);
    List<AuditLogResponse> getAllLogs();
    List<AuditLogResponse> getLogsByUser(String username);
}
