package com.banking.controller;

import com.banking.dto.ApiResponse;
import com.banking.dto.AuditLogResponse;
import com.banking.service.AuditService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audit")
public class AuditController {

    private final AuditService auditService;

    public AuditController(AuditService auditService) {
        this.auditService = auditService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AuditLogResponse>>> getAllLogs() {
        List<AuditLogResponse> response = auditService.getAllLogs();
        ApiResponse<List<AuditLogResponse>> apiResponse = new ApiResponse<>(true, "Audit logs retrieved successfully", response);
        return ResponseEntity.ok(apiResponse);
    }

    @GetMapping("/user/{username}")
    public ResponseEntity<ApiResponse<List<AuditLogResponse>>> getLogsByUser(@PathVariable String username) {
        List<AuditLogResponse> response = auditService.getLogsByUser(username);
        ApiResponse<List<AuditLogResponse>> apiResponse = new ApiResponse<>(true, "User audit logs retrieved successfully", response);
        return ResponseEntity.ok(apiResponse);
    }
}
