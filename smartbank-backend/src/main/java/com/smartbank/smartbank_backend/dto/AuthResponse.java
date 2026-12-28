package com.smartbank.smartbank_backend.dto;

public record AuthResponse(
    Long userId,
    String name,
    String email,
    String mobile,
    String token
) {}