package com.smartbank.smartbank_backend.service;

import com.smartbank.smartbank_backend.entity.*;
import com.smartbank.smartbank_backend.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public AccountService(
            AccountRepository accountRepository,
            TransactionRepository transactionRepository) {

        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    @Transactional(readOnly = true)
    public BigDecimal getBalance(Long userId) {

        Account account = accountRepository
                .findByUserId(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Account not found"));

        return account.getBalance();
    }

    @Transactional
    public BigDecimal deposit(Long userId, BigDecimal amount) {

        validateAmount(amount);

        Account account = accountRepository
                .findByUserIdForUpdate(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Account not found"));

        BigDecimal newBalance =
                account.getBalance().add(amount);

        account.setBalance(newBalance);

        accountRepository.save(account);

        saveTransaction(
                account,
                TransactionType.DEPOSIT,
                amount,
                newBalance
        );

        return newBalance;
    }

    @Transactional
    public BigDecimal withdraw(Long userId, BigDecimal amount) {

        validateAmount(amount);

        Account account = accountRepository
                .findByUserIdForUpdate(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Account not found"));

        if (account.getBalance().compareTo(amount) < 0) {
            throw new IllegalArgumentException(
                    "Insufficient balance");
        }

        BigDecimal newBalance =
                account.getBalance().subtract(amount);

        account.setBalance(newBalance);

        accountRepository.save(account);

        saveTransaction(
                account,
                TransactionType.WITHDRAW,
                amount,
                newBalance
        );

        return newBalance;
    }

    private void validateAmount(BigDecimal amount) {

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0 ||
                amount.scale() > 2 ||
                amount.precision() > 19) {

            throw new IllegalArgumentException(
                    "Enter a valid positive amount with up to 2 decimal places");
        }
    }

    private void saveTransaction(
            Account account,
            TransactionType type,
            BigDecimal amount,
            BigDecimal balanceAfter) {

        Transaction transaction = new Transaction();

        transaction.setAccount(account);
        transaction.setType(type);
        transaction.setAmount(amount);
        transaction.setBalanceAfter(balanceAfter);
        transaction.setTransactionDate(LocalDateTime.now());
        transaction.setDescription(type.name());

        transactionRepository.save(transaction);
    }
    @Transactional
    public BigDecimal transfer(
        Long senderUserId,
        String toAccountNumber,
        BigDecimal amount) {

    validateAmount(amount);

    if (toAccountNumber == null ||
            toAccountNumber.isBlank()) {
        throw new IllegalArgumentException(
                "Receiver account number is required");
    }

    Account senderAccount = accountRepository
            .findByUserId(senderUserId)
            .orElseThrow(() ->
                    new IllegalArgumentException(
                            "Sender account not found"));

    Account receiverAccount = accountRepository
            .findByAccountNumber(toAccountNumber.trim())
            .orElseThrow(() ->
                    new IllegalArgumentException(
                            "Receiver account not found"));

    if (senderAccount.getId().equals(receiverAccount.getId())) {
        throw new IllegalArgumentException(
                "Cannot transfer money to your own account");
    }

    // Lock accounts in consistent ID order to reduce deadlock risk
    Long firstId = Math.min(senderAccount.getId(), receiverAccount.getId());
    Long secondId = Math.max(senderAccount.getId(), receiverAccount.getId());

    Account first = accountRepository.findByUserIdForUpdate(firstId)
            .orElseThrow(() ->
                    new IllegalArgumentException("Account not found"));

    Account second = accountRepository.findByUserIdForUpdate(secondId)
            .orElseThrow(() ->
                    new IllegalArgumentException("Account not found"));

    Account sender = first.getId().equals(senderAccount.getId())
            ? first : second;

    Account receiver = first.getId().equals(receiverAccount.getId())
            ? first : second;

    if (sender.getBalance().compareTo(amount) < 0) {
        throw new IllegalArgumentException(
                "Insufficient balance");
    }

    BigDecimal senderNewBalance =
            sender.getBalance().subtract(amount);

    BigDecimal receiverNewBalance =
            receiver.getBalance().add(amount);

    sender.setBalance(senderNewBalance);
    receiver.setBalance(receiverNewBalance);

    accountRepository.save(sender);
    accountRepository.save(receiver);

    saveTransaction(
            sender,
            TransactionType.TRANSFER_OUT,
            amount,
            senderNewBalance
    );

    saveTransaction(
            receiver,
            TransactionType.TRANSFER_IN,
            amount,
            receiverNewBalance
    );

    return senderNewBalance;
}
}