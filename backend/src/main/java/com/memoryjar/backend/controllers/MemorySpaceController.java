package com.memoryjar.backend.controllers;
import com.memoryjar.backend.models.MemoryDetails;
import com.memoryjar.backend.models.MemorySpace;
import com.memoryjar.backend.repositories.MemorySpaceRepository;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;

@RestController
@RequestMapping("/api/memory-space")
public class MemorySpaceController {
    private final MemorySpaceRepository memorySpaceRepository;

    public MemorySpaceController(MemorySpaceRepository memorySpaceRepository) {
        this.memorySpaceRepository = memorySpaceRepository;
    }

    @GetMapping
    public List<MemorySpace> getAllMemorySpaces() {
        return memorySpaceRepository.findAll();
    }

    @GetMapping("/{id}")
    public MemorySpace getMemorySpaceById(@PathVariable Long id) {
        return memorySpaceRepository.findById(id).orElse(null);
    }

    @PostMapping
    public MemorySpace createMemorySpace(@RequestBody MemorySpace memorySpace) {
        return memorySpaceRepository.save(memorySpace);
    }

    @PutMapping("/{id}")
    public MemorySpace updateMemorySpace(
            @PathVariable Long id,
            @RequestBody MemorySpace memorySpace) {
        MemorySpace existingMemorySpace = memorySpaceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("MemorySpace not found with id: " + id));
        memorySpace.setId(existingMemorySpace.getId());
        return memorySpaceRepository.save(memorySpace);
    }

    @DeleteMapping("/{id}")
    public void deleteMemorySpace(@PathVariable Long id){
        memorySpaceRepository.deleteById(id);
    }
}