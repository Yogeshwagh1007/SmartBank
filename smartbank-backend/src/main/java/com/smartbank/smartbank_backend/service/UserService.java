package com.smartbank.smartbank_backend.service;

import com.smartbank.smartbank_backend.dto.UserResponse;
import com.smartbank.smartbank_backend.entity.User;
import com.smartbank.smartbank_backend.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public User getUserById(Long userId) {

        return userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "User not found"));
    }
    @Transactional(readOnly = true)
public UserResponse getUserProfile(Long userId) {

    User user = userRepository.findById(userId)
            .orElseThrow(() ->
                    new IllegalArgumentException("User not found"));

    return new UserResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getMobile()
    );
    }
}