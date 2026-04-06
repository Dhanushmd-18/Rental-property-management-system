package com.example.RentalProperty.service;

import com.example.RentalProperty.dto.request.LoginRequest;
import com.example.RentalProperty.dto.request.RegisterRequest;
import com.example.RentalProperty.dto.response.AuthResponse;
import com.example.RentalProperty.dto.response.UserResponse;
import com.example.RentalProperty.enums.Role;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.RentalProperty.security.JwtUtil;



@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {

    // check if user already exists
    if (userRepository.findByEmail(request.getEmail()).isPresent()) {
        throw new RuntimeException("Email already registered!");
    }

    User user = new User();
    user.setName(request.getName());
    user.setEmail(request.getEmail());
    user.setPassword(passwordEncoder.encode(request.getPassword()));
    user.setRole(resolveRole(request.getRole()));

    userRepository.save(user);

    String token = jwtUtil.generateToken(user.getEmail());

    return new AuthResponse(token, user.getRole().name(), UserResponse.from(user), "User Registered Successfully");
}

    public AuthResponse login(LoginRequest request) {

    System.out.println("Login attempt for: " + request.getEmail());

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("User not found"));

    System.out.println("User found: " + user.getEmail());

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
        throw new RuntimeException("Invalid password");
    }

    System.out.println("Password matched");

    String token = jwtUtil.generateToken(user.getEmail());

    System.out.println("Token generated");

    return new AuthResponse(token, user.getRole().name(), UserResponse.from(user), "Login successful");
}

    private Role resolveRole(String role) {
        if (role == null || role.isBlank()) {
            return Role.BUYER;
        }

        String normalizedRole = role.trim().toUpperCase();

        if ("HOST".equals(normalizedRole)) {
            return Role.SELLER;
        }

        if ("USER".equals(normalizedRole)) {
            return Role.BUYER;
        }

        return Role.valueOf(normalizedRole);
    }
}