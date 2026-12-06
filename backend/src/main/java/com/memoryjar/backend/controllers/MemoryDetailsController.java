package com.memoryjar.backend.controllers;
import com.memoryjar.backend.models.MemoryDetails;
import com.memoryjar.backend.repositories.MemoryDetailsRepository;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;


@RestController
@RequestMapping ("/api/memory-details")
public class MemoryDetailsController {
    private final MemoryDetailsRepository memoryDetailsRepository;

    public MemoryDetailsController(MemoryDetailsRepository memoryDetailsRepository) {
        this.memoryDetailsRepository = memoryDetailsRepository;
    }
}
