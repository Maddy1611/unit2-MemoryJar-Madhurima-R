
package com.memoryjar.backend.services;

import com.memoryjar.backend.dto.request.RegisterRequest;
import com.memoryjar.backend.dto.request.LoginRequest;
import com.memoryjar.backend.dto.response.UserResponse;
import com.memoryjar.backend.models.MemoryUser;
import com.memoryjar.backend.repositories.MemoryUserRepository;
import com.memoryjar.backend.models.MemorySpace;
import com.memoryjar.backend.repositories.MemorySpaceRepository;


import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.LocalDate;

@Service
public class AuthService {

    private final MemoryUserRepository memoryUserRepository;
    private final MemorySpaceRepository memorySpaceRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(MemoryUserRepository memoryUserRepository,
                       MemorySpaceRepository memorySpaceRepository,
                       PasswordEncoder passwordEncoder) {
        this.memoryUserRepository = memoryUserRepository;
        this.memorySpaceRepository = memorySpaceRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register a new user
    public UserResponse register(RegisterRequest request) {

        if (memoryUserRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email is already registered");
        }

        MemoryUser user = new MemoryUser();

        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");

        MemoryUser savedUser = memoryUserRepository.save(user);

        MemorySpace memorySpace = new MemorySpace();
        memorySpace.setName(savedUser.getUsername() + "'s Memory Space");
        memorySpace.setCreatedAt(LocalDate.now());
        savedUser.addMemorySpace(memorySpace);
        memorySpaceRepository.save(memorySpace);


        return new UserResponse(
                savedUser.getId(),
                savedUser.getUsername(),
                savedUser.getEmail()
        );
    }

    // Login an existing user
    public UserResponse login(LoginRequest request) {

        MemoryUser user = memoryUserRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        return new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail()
        );
    }
}
