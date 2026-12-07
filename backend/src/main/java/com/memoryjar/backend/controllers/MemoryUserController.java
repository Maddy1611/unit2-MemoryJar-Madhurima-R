package com.memoryjar.backend.controllers;
import com.memoryjar.backend.models.MemoryUser;
import com.memoryjar.backend.repositories.MemoryUserRepository;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;

@RestController
@RequestMapping("/api/memory-user")
public class MemoryUserController {
    private final MemoryUserRepository memoryUserRepository;

    public MemoryUserController(MemoryUserRepository memoryUserRepository) {
        this.memoryUserRepository = memoryUserRepository;
    }
}
