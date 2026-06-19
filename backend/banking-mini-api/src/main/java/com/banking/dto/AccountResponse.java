package com.banking.dto;

import java.math.BigDecimal;

public class AccountResponse {
    private Long id;
    private String accountNumber;
    private String accountHolderName;
    private BigDecimal balance;
    private String status;

    public AccountResponse() {}

    public AccountResponse(Long id, String accountNumber, String accountHolderName, BigDecimal balance, String status) {
        this.id = id;
        this.accountNumber = accountNumber;
        this.accountHolderName = accountHolderName;
        this.balance = balance;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getAccountNumber() { return accountNumber; }
    public void setAccountNumber(String accountNumber) { this.accountNumber = accountNumber; }
    public String getAccountHolderName() { return accountHolderName; }
    public void setAccountHolderName(String accountHolderName) { this.accountHolderName = accountHolderName; }
    public BigDecimal getBalance() { return balance; }
    public void setBalance(BigDecimal balance) { this.balance = balance; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public static AccountResponseBuilder builder() {
        return new AccountResponseBuilder();
    }

    public static class AccountResponseBuilder {
        private Long id;
        private String accountNumber;
        private String accountHolderName;
        private BigDecimal balance;
        private String status;

        public AccountResponseBuilder id(Long id) { this.id = id; return this; }
        public AccountResponseBuilder accountNumber(String accountNumber) { this.accountNumber = accountNumber; return this; }
        public AccountResponseBuilder accountHolderName(String accountHolderName) { this.accountHolderName = accountHolderName; return this; }
        public AccountResponseBuilder balance(BigDecimal balance) { this.balance = balance; return this; }
        public AccountResponseBuilder status(String status) { this.status = status; return this; }

        public AccountResponse build() {
            return new AccountResponse(id, accountNumber, accountHolderName, balance, status);
        }
    }
}
