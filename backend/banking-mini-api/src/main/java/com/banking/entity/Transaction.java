package com.banking.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "source_account_id")
    private Account sourceAccount;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "destination_account_id")
    private Account destinationAccount;

    private String transactionType;
    private BigDecimal amount;
    private String description;

    private LocalDateTime transactionTime;

    @PrePersist
    protected void onCreate() {
        transactionTime = LocalDateTime.now();
    }

    public Transaction() {}

    public Transaction(Long id, Account sourceAccount, Account destinationAccount, String transactionType, BigDecimal amount, String description, LocalDateTime transactionTime) {
        this.id = id;
        this.sourceAccount = sourceAccount;
        this.destinationAccount = destinationAccount;
        this.transactionType = transactionType;
        this.amount = amount;
        this.description = description;
        this.transactionTime = transactionTime;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Account getSourceAccount() { return sourceAccount; }
    public void setSourceAccount(Account sourceAccount) { this.sourceAccount = sourceAccount; }
    public Account getDestinationAccount() { return destinationAccount; }
    public void setDestinationAccount(Account destinationAccount) { this.destinationAccount = destinationAccount; }
    public String getTransactionType() { return transactionType; }
    public void setTransactionType(String transactionType) { this.transactionType = transactionType; }
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public LocalDateTime getTransactionTime() { return transactionTime; }
    public void setTransactionTime(LocalDateTime transactionTime) { this.transactionTime = transactionTime; }

    public static TransactionBuilder builder() {
        return new TransactionBuilder();
    }

    public static class TransactionBuilder {
        private Long id;
        private Account sourceAccount;
        private Account destinationAccount;
        private String transactionType;
        private BigDecimal amount;
        private String description;
        private LocalDateTime transactionTime;

        public TransactionBuilder id(Long id) { this.id = id; return this; }
        public TransactionBuilder sourceAccount(Account sourceAccount) { this.sourceAccount = sourceAccount; return this; }
        public TransactionBuilder destinationAccount(Account destinationAccount) { this.destinationAccount = destinationAccount; return this; }
        public TransactionBuilder transactionType(String transactionType) { this.transactionType = transactionType; return this; }
        public TransactionBuilder amount(BigDecimal amount) { this.amount = amount; return this; }
        public TransactionBuilder description(String description) { this.description = description; return this; }
        public TransactionBuilder transactionTime(LocalDateTime transactionTime) { this.transactionTime = transactionTime; return this; }

        public Transaction build() {
            return new Transaction(id, sourceAccount, destinationAccount, transactionType, amount, description, transactionTime);
        }
    }
}
