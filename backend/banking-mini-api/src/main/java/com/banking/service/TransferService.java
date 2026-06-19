package com.banking.service;

import com.banking.dto.TransferRequest;
import com.banking.dto.TransactionResponse;

public interface TransferService {
    TransactionResponse transfer(TransferRequest request);
}
