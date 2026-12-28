package com.smartbank.smartbank_backend.controller;

import com.smartbank.smartbank_backend.dto.TransactionResponse;
import com.smartbank.smartbank_backend.service.TransactionService;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(
            TransactionService transactionService) {

        this.transactionService = transactionService;
    }

    @GetMapping
    public List<TransactionResponse> getTransactions(
            @AuthenticationPrincipal Jwt jwt) {

        Long userId = Long.valueOf(
                jwt.getClaimAsString("userId")
        );

        return transactionService.getTransactions(userId);
    }
}
