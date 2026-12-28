package com.smartbank.smartbank_backend.service;

import com.smartbank.smartbank_backend.dto.TransactionResponse;
import com.smartbank.smartbank_backend.entity.Account;
import com.smartbank.smartbank_backend.repository.AccountRepository;
import com.smartbank.smartbank_backend.repository.TransactionRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final AccountRepository accountRepository;

    public TransactionService(
            TransactionRepository transactionRepository,
            AccountRepository accountRepository) {

        this.transactionRepository = transactionRepository;
        this.accountRepository = accountRepository;
    }

    @Transactional(readOnly = true)
    public List<TransactionResponse> getTransactions(Long userId) {

        Account account = accountRepository
                .findByUserId(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Account not found"));

        return transactionRepository
                .findByAccountIdOrderByTransactionDateDesc(account.getId())
                .stream()
                .map(t -> new TransactionResponse(
                        t.getId(),
                        t.getType().name(),
                        t.getAmount(),
                        t.getBalanceAfter(),
                        t.getTransactionDate(),
                        t.getDescription()
                ))
                .toList();
    }
}