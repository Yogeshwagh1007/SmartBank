package com.smartbank.smartbank_backend.dto;

import java.math.BigDecimal;

public record TransferRequest(
        String toAccountNumber,
        BigDecimal amount
) {}