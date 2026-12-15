package com.example.ftms.controller;

import com.example.ftms.dto.CreateAccountRequest;
import com.example.ftms.model.Account;
import com.example.ftms.repository.AccountRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {
    private final AccountRepository repository;

    public AccountController(AccountRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Account> getAccounts() {
        return repository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Account createAccount(@Valid @RequestBody CreateAccountRequest request) {
        if (repository.existsByAccountNumber(request.accountNumber())) {
            throw new IllegalArgumentException("Account number already exists.");
        }
        return repository.save(new Account(
            request.accountNumber(), request.holderName(), BigDecimal.ZERO
        ));
    }
}
