
package com.memoryjar.backend.controllers;

import com.memoryjar.backend.models.MemoryDetails;
import com.memoryjar.backend.repositories.MemoryDetailsRepository;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;

import java.util.List;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@RestController
@RequestMapping("/api/memory-details")
public class MemoryDetailsController {

    private final MemoryDetailsRepository memoryDetailsRepository;

    public MemoryDetailsController(
            MemoryDetailsRepository memoryDetailsRepository) {
        this.memoryDetailsRepository = memoryDetailsRepository;
    }

    // GET: Get all memories
    @GetMapping
    public List<MemoryDetails> getAllMemoryDetails() {
        return memoryDetailsRepository.findAll();
    }

    // GET: Get memory by ID
    @GetMapping("/{id}")
    public MemoryDetails getMemoryDetailsById(@PathVariable Long id) {
        return memoryDetailsRepository.findById(id).orElse(null);
    }

    // POST: Create a memory without an image
    @PostMapping
    public MemoryDetails createMemoryDetails(
            @RequestBody MemoryDetails memoryDetails) {
        return memoryDetailsRepository.save(memoryDetails);
    }

    // POST: Create a memory with an image
    @PostMapping(
            value = "/upload",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public MemoryDetails uploadMemory(
            @RequestPart("memory") MemoryDetails memoryDetails,
            @RequestPart("image") MultipartFile image
    ) throws IOException {

        if (image.isEmpty()) {
            throw new IllegalArgumentException("Please select an image.");
        }

        // Create uploads folder
        Path uploadDirectory = Paths.get("uploads")
                .toAbsolutePath()
                .normalize();

        Files.createDirectories(uploadDirectory);

        // Generate unique filename
        String originalName = image.getOriginalFilename();
        String extension = "";

        if (originalName != null && originalName.contains(".")) {
            extension = originalName.substring(
                    originalName.lastIndexOf(".")
            ).toLowerCase();
        }

        String fileName = UUID.randomUUID() + extension;

        // Save image file
        Path filePath = uploadDirectory.resolve(fileName);
        image.transferTo(filePath);

        // Save image URL in MySQL
        memoryDetails.setImageUrl(
                "/api/memory-details/uploads/" + fileName
        );

        return memoryDetailsRepository.save(memoryDetails);
    }

    // GET: Retrieve an uploaded image
    @GetMapping("/uploads/{fileName:.+}")
    public ResponseEntity<Resource> getImage(
            @PathVariable String fileName) throws IOException {

        Path uploadDirectory = Paths.get("uploads")
                .toAbsolutePath()
                .normalize();

        Path imagePath = uploadDirectory.resolve(fileName).normalize();

        if (!imagePath.startsWith(uploadDirectory)
                || !Files.isRegularFile(imagePath)) {
            return ResponseEntity.notFound().build();
        }

        Resource resource = new UrlResource(imagePath.toUri());

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .body(resource);
    }

    // PUT: Update a memory
    @PutMapping("/{id}")
    public MemoryDetails updateMemoryDetails(
            @PathVariable Long id,
            @RequestBody MemoryDetails updatedMemoryDetails) {

        MemoryDetails existingMemoryDetails =
                memoryDetailsRepository.findById(id)
                        .orElseThrow(() -> new RuntimeException(
                                "MemoryDetails not found with id: " + id));

        updatedMemoryDetails.setId(existingMemoryDetails.getId());

        return memoryDetailsRepository.save(updatedMemoryDetails);
    }

    // Patch: Update a memory's image
    @PatchMapping("/{id}/favorite")
    public MemoryDetails updateMemoryFavorite(@PathVariable Long id) {
        MemoryDetails memory = memoryDetailsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Memory not found with id: " + id));

        memory.setFavorite(!Boolean.TRUE.equals(memory.getFavorite()));
        return memoryDetailsRepository.save(memory);
    }
    // DELETE: Delete a memory
    @DeleteMapping("/{id}")
    public void deleteMemoryDetails(@PathVariable Long id) {
        memoryDetailsRepository.deleteById(id);
    }
}
