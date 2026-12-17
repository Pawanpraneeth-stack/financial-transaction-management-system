package com.example.ftms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record CreateAccountRequest(
    @NotBlank @Pattern(regexp = "[A-Za-z0-9-]{4,20}") String accountNumber,
    @NotBlank String holderName
) {}
