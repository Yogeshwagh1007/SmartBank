package com.smartbank.smartbank_backend.controller;

import com.smartbank.smartbank_backend.service.AccountService;
import com.smartbank.smartbank_backend.dto.AmountRequest;
//import jakarta.validation.Valid;
import com.smartbank.smartbank_backend.dto.TransferRequest;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    private Long getUserId(Jwt jwt) {
        return Long.valueOf(
                jwt.getClaimAsString("userId"));
    }

    @GetMapping("/balance")
    public Map<String, BigDecimal> getBalance(
            @AuthenticationPrincipal Jwt jwt) {

        BigDecimal balance =
                accountService.getBalance(getUserId(jwt));

        return Map.of("balance", balance);
    }

    @PostMapping("/deposit")
    public Map<String, BigDecimal> deposit(
            @AuthenticationPrincipal Jwt jwt,
            @RequestBody AmountRequest request) {

        BigDecimal balance = accountService.deposit(
                getUserId(jwt),
                request.amount()
        );

        return Map.of("balance", balance);
    }

    @PostMapping("/withdraw")
    public Map<String, BigDecimal> withdraw(
            @AuthenticationPrincipal Jwt jwt,
            @RequestBody AmountRequest request) {

        BigDecimal balance = accountService.withdraw(
                getUserId(jwt),
                request.amount()
        );

        return Map.of("balance", balance);
    }

    @PostMapping("/transfer")
    public Map<String, BigDecimal> transfer(
        @AuthenticationPrincipal Jwt jwt,
        @RequestBody TransferRequest request) {

         BigDecimal balance = accountService.transfer(
            getUserId(jwt),
            request.toAccountNumber(),
            request.amount()
    );

    return Map.of("balance", balance);
 }
}