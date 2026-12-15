package com.memoryjar.backend.controllers;

import jakarta.validation.Valid;
import com.memoryjar.backend.dto.request.LoginRequest;
import com.memoryjar.backend.dto.request.RegisterRequest;
import com.memoryjar.backend.dto.response.UserResponse;
import com.memoryjar.backend.services.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request) {
        UserResponse userResponse = authService.register(request);
        return new ResponseEntity<>(userResponse, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@Valid @RequestBody LoginRequest request) {
        UserResponse userResponse = authService.login(request);
        return ResponseEntity.ok(userResponse);
    }

}
