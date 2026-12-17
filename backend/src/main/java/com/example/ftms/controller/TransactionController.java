package com.example.ftms.controller;

import com.example.ftms.dto.CreateTransactionRequest;
import com.example.ftms.model.FinancialTransaction;
import com.example.ftms.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    private final TransactionService service;

    public TransactionController(TransactionService service) {
        this.service = service;
    }

    @GetMapping
    public List<FinancialTransaction> getTransactions() {
        return service.getAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FinancialTransaction createTransaction(@Valid @RequestBody CreateTransactionRequest request) {
        return service.create(request);
    }
}
