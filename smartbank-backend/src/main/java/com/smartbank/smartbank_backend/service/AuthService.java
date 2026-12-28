package com.smartbank.smartbank_backend.service;
import com.smartbank.smartbank_backend.security.JwtService;
import com.smartbank.smartbank_backend.dto.*;
import com.smartbank.smartbank_backend.entity.*;
import com.smartbank.smartbank_backend.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final AccountRepository accountRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            AccountRepository accountRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.accountRepository = accountRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }
    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String email = request.email().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "Email already registered");
        }

        User user = new User();

        user.setName(request.name().trim());
        user.setEmail(email);
        user.setMobile(request.mobile().trim());
        user.setPassword(
                passwordEncoder.encode(request.password()));

        User savedUser = userRepository.save(user);

        Account account = new Account();

        account.setUser(savedUser);
        account.setAccountNumber(
                UUID.randomUUID().toString());
        account.setBalance(BigDecimal.ZERO);

        accountRepository.save(account);

        return new AuthResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getMobile(),
                null
        );
    }

    public AuthResponse login(LoginRequest request) {

    User user = userRepository
            .findByEmail(request.email().trim().toLowerCase())
            .orElseThrow(() ->
                    new IllegalArgumentException(
                            "Invalid email or password"));

    if (!passwordEncoder.matches(
            request.password(), user.getPassword())) {

        throw new IllegalArgumentException(
                "Invalid email or password");
    }

    String token = jwtService.generateToken(user);

    return new AuthResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getMobile(),
            token
    );
}
}