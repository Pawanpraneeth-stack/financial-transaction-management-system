package com.example.ftms.service;

import com.example.ftms.dto.CreateTransactionRequest;
import com.example.ftms.model.Account;
import com.example.ftms.model.FinancialTransaction;
import com.example.ftms.repository.AccountRepository;
import com.example.ftms.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class TransactionService {
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public TransactionService(AccountRepository accountRepository,
                              TransactionRepository transactionRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    public List<FinancialTransaction> getAll() {
        return transactionRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public FinancialTransaction create(CreateTransactionRequest request) {
        String type = request.type().trim().toUpperCase();
        BigDecimal amount = request.amount();

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Amount must be greater than zero.");
        }

        Account source = accountRepository.findById(request.sourceAccountId())
            .orElseThrow(() -> new IllegalArgumentException("Source account not found."));

        switch (type) {
            case "DEPOSIT" -> source.setBalance(source.getBalance().add(amount));
            case "WITHDRAW" -> {
                ensureSufficientBalance(source, amount);
                source.setBalance(source.getBalance().subtract(amount));
            }
            case "TRANSFER" -> {
                if (request.targetAccountId() == null) {
                    throw new IllegalArgumentException("Target account is required for transfer.");
                }
                if (request.targetAccountId().equals(request.sourceAccountId())) {
                    throw new IllegalArgumentException("Source and target accounts must be different.");
                }
                Account target = accountRepository.findById(request.targetAccountId())
                    .orElseThrow(() -> new IllegalArgumentException("Target account not found."));
                ensureSufficientBalance(source, amount);
                source.setBalance(source.getBalance().subtract(amount));
                target.setBalance(target.getBalance().add(amount));
                accountRepository.save(target);
            }
            default -> throw new IllegalArgumentException("Type must be DEPOSIT, WITHDRAW, or TRANSFER.");
        }

        accountRepository.save(source);
        return transactionRepository.save(new FinancialTransaction(
            type, source.getId(), request.targetAccountId(), amount, request.description()
        ));
    }

    private void ensureSufficientBalance(Account account, BigDecimal amount) {
        if (account.getBalance().compareTo(amount) < 0) {
            throw new IllegalArgumentException("Insufficient account balance.");
        }
    }
}
