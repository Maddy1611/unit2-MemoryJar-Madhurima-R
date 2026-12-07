package com.memoryjar.backend.controllers;
import com.memoryjar.backend.models.MemoryUser;
import com.memoryjar.backend.repositories.MemoryUserRepository;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;

@RestController
@RequestMapping("/api/memory-user")
public class MemoryUserController {
    private final MemoryUserRepository memoryUserRepository;

    public MemoryUserController(MemoryUserRepository memoryUserRepository) {
        this.memoryUserRepository = memoryUserRepository;
    }

    @GetMapping
    public List<MemoryUser> getAllMemoryUsers() {
        return memoryUserRepository.findAll();
    }

    @GetMapping("/{id}")
    public MemoryUser getMemoryUserById(@PathVariable Long id) {
        return memoryUserRepository.findById(id).orElse(null);
    }

    @PostMapping
    public MemoryUser createMemoryUser(@RequestBody MemoryUser memoryUser) {
        return memoryUserRepository.save(memoryUser);
    }

    @PutMapping("/{id}")
    public MemoryUser updateMemoryUser(
            @PathVariable Long id,
            @RequestBody MemoryUser updatedMemoryUser) {
        MemoryUser existingMemoryUser = memoryUserRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("MemoryUser not found with id: " + id));
        updatedMemoryUser.setId(existingMemoryUser.getId());
        return memoryUserRepository.save(updatedMemoryUser);
    }

    @DeleteMapping("/{id}")
    public void deleteMemoryUser(@PathVariable Long id) {
        memoryUserRepository.deleteById(id);
    }
}