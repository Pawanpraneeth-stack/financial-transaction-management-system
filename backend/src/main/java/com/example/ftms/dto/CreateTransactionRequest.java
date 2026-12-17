package com.example.ftms.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record CreateTransactionRequest(
    @NotNull String type,
    @NotNull Long sourceAccountId,
    Long targetAccountId,
    @NotNull @DecimalMin(value = "0.01") BigDecimal amount,
    String description
) {}
