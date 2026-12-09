package com.memoryjar.backend.controllers;
import com.memoryjar.backend.models.MemoryDetails;
import com.memoryjar.backend.repositories.MemoryDetailsRepository;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;


@RestController
@RequestMapping ("/api/memory-details")
public class MemoryDetailsController {
    private final MemoryDetailsRepository memoryDetailsRepository;

    public MemoryDetailsController(MemoryDetailsRepository memoryDetailsRepository) {
        this.memoryDetailsRepository = memoryDetailsRepository;
    }

    @GetMapping
    public List<MemoryDetails> getAllMemoryDetails() {
        return memoryDetailsRepository.findAll();
    }

    @GetMapping ("/{id}")
    public MemoryDetails getMemoryDetailsById(@PathVariable Long id) {
        return memoryDetailsRepository.findById(id).orElse(null);
    }

    @PostMapping
    public MemoryDetails createMemoryDetails(@RequestBody MemoryDetails memoryDetails){
        return memoryDetailsRepository.save(memoryDetails);
    }

    @PutMapping ("/{id}")
    public MemoryDetails updateMemoryDetails(
            @PathVariable Long id,
            @RequestBody MemoryDetails updatedMemoryDetails){
        MemoryDetails existingMemoryDetails = memoryDetailsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("MemoryDetails not found with id: " + id));
        updatedMemoryDetails.setId(existingMemoryDetails.getId());
        return memoryDetailsRepository.save(updatedMemoryDetails);
    }

    @DeleteMapping ("/{id}")
    public void deleteMemoryDetails(@PathVariable Long id){
        memoryDetailsRepository.deleteById(id);
    }

}
