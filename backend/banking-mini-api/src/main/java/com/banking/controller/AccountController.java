package com.banking.controller;

import com.banking.dto.AccountResponse;
import com.banking.dto.ApiResponse;
import com.banking.dto.CreateAccountRequest;
import com.banking.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<AccountResponse>> createAccount(@Valid @RequestBody CreateAccountRequest request) {
        AccountResponse response = accountService.createAccount(request);
        ApiResponse<AccountResponse> apiResponse = new ApiResponse<>(true, "Account created successfully", response);
        return new ResponseEntity<>(apiResponse, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AccountResponse>> getAccountById(@PathVariable Long id) {
        AccountResponse response = accountService.getAccountById(id);
        ApiResponse<AccountResponse> apiResponse = new ApiResponse<>(true, "Account retrieved successfully", response);
        return ResponseEntity.ok(apiResponse);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AccountResponse>>> getAllAccounts() {
        List<AccountResponse> response = accountService.getAllAccounts();
        ApiResponse<List<AccountResponse>> apiResponse = new ApiResponse<>(true, "All accounts retrieved successfully", response);
        return ResponseEntity.ok(apiResponse);
    }

    @GetMapping("/account-number/{accountNumber}")
    public ResponseEntity<ApiResponse<AccountResponse>> getAccountByNumber(@PathVariable String accountNumber) {
        AccountResponse response = accountService.getAccountByNumber(accountNumber);
        ApiResponse<AccountResponse> apiResponse = new ApiResponse<>(true, "Account retrieved successfully", response);
        return ResponseEntity.ok(apiResponse);
    }
}
