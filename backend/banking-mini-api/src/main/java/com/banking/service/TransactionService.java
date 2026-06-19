package com.banking.service;

import com.banking.dto.DepositRequest;
import com.banking.dto.TransactionResponse;
import com.banking.dto.WithdrawRequest;
import java.util.List;

public interface TransactionService {
    TransactionResponse deposit(DepositRequest request);
    TransactionResponse withdraw(WithdrawRequest request);
    List<TransactionResponse> getTransactionsByAccount(Long accountId);
    List<TransactionResponse> getAllTransactions();
}
