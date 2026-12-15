
package com.memoryjar.backend.services;

import com.memoryjar.backend.dto.request.RegisterRequest;
import com.memoryjar.backend.dto.request.LoginRequest;
import com.memoryjar.backend.dto.response.UserResponse;
import com.memoryjar.backend.models.MemoryUser;
import com.memoryjar.backend.repositories.MemoryUserRepository;
import com.memoryjar.backend.models.MemorySpace;
import com.memoryjar.backend.repositories.MemorySpaceRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import jakarta.servlet.http.HttpServletResponse;
import java.time.LocalDate;

@Service
public class AuthService {

    private final MemoryUserRepository memoryUserRepository;
    private final MemorySpaceRepository memorySpaceRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public AuthService(MemoryUserRepository memoryUserRepository,
                       MemorySpaceRepository memorySpaceRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager) {
        this.memoryUserRepository = memoryUserRepository;
        this.memorySpaceRepository = memorySpaceRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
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
    public UserResponse login(LoginRequest request, HttpServletRequest httpRequest,HttpServletResponse httpResponse) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        SecurityContext securityContext = SecurityContextHolder.createEmptyContext();
        securityContext.setAuthentication(authentication);
        SecurityContextHolder.setContext(securityContext);

        HttpSessionSecurityContextRepository contextRepository =
                new HttpSessionSecurityContextRepository();

        contextRepository.saveContext(
                securityContext,
                httpRequest,
                httpResponse
        );

        MemoryUser user = memoryUserRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid email or password"));

        return new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail()
        );
        }
    // Get the currently logged-in user
    public UserResponse getCurrentUser(String email) {

        MemoryUser user = memoryUserRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail()
        );
    }
}
