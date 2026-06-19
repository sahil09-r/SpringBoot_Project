package com.banking.controller;

import com.banking.dto.ApiResponse;
import com.banking.dto.DepositRequest;
import com.banking.dto.TransactionResponse;
import com.banking.dto.WithdrawRequest;
import com.banking.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
       this.transactionService = transactionService;
    }

    @PostMapping("/deposit")
    public ResponseEntity<ApiResponse<TransactionResponse>> deposit(@Valid @RequestBody DepositRequest request) {
        TransactionResponse response = transactionService.deposit(request);
        ApiResponse<TransactionResponse> apiResponse = new ApiResponse<>(true, "Deposit successful", response);
        return ResponseEntity.ok(apiResponse);
    }

    @PostMapping("/withdraw")
    public ResponseEntity<ApiResponse<TransactionResponse>> withdraw(@Valid @RequestBody WithdrawRequest request) {
        TransactionResponse response = transactionService.withdraw(request);
        ApiResponse<TransactionResponse> apiResponse = new ApiResponse<>(true, "Withdrawal successful", response);
        return ResponseEntity.ok(apiResponse);
    }

    @GetMapping("/account/{accountId}")
    public ResponseEntity<ApiResponse<List<TransactionResponse>>> getTransactionsByAccount(@PathVariable Long accountId) {
        List<TransactionResponse> response = transactionService.getTransactionsByAccount(accountId);
        ApiResponse<List<TransactionResponse>> apiResponse = new ApiResponse<>(true, "Transaction history retrieved successfully", response);
        return ResponseEntity.ok(apiResponse);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<TransactionResponse>>> getAllTransactions() {
        List<TransactionResponse> response = transactionService.getAllTransactions();
        ApiResponse<List<TransactionResponse>> apiResponse = new ApiResponse<>(true, "All transactions retrieved successfully", response);
        return ResponseEntity.ok(apiResponse);
    }
}
