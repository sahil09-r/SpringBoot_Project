package com.banking.service;

import com.banking.dto.AccountResponse;
import com.banking.dto.CreateAccountRequest;
import java.util.List;

public interface AccountService {
    AccountResponse createAccount(CreateAccountRequest request);
    AccountResponse getAccountById(Long id);
    List<AccountResponse> getAllAccounts();
    AccountResponse getAccountByNumber(String accountNumber);
}
