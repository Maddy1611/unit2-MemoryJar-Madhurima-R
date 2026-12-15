package com.memoryjar.backend.models;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.LocalDate;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import java.util.List;
import java.util.ArrayList;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;


@Entity
public class MemorySpace {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String description;
    private LocalDate createdAt;

    public MemorySpace() {
    }

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    @JsonBackReference("user-memorySpaces")
    private MemoryUser memoryUser;

    @OneToMany (mappedBy = "memorySpace")
    @JsonManagedReference("memorySpace-memoryDetails")
    private List<MemoryDetails> memoryDetails = new ArrayList<MemoryDetails>();

    public List<MemoryDetails> getMemories() {
        return memoryDetails;
    }

    public void setMemories(List<MemoryDetails> memories) {
        this.memoryDetails = memories;
    }

    public MemorySpace(Long id, String name, String description, LocalDate createdAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDate createdAt) {
        this.createdAt = createdAt;
    }

    public MemoryUser getMemoryUser() {
        return memoryUser;
    }

    public void setMemoryUser(MemoryUser memoryUser) {
        this.memoryUser = memoryUser;
    }
}
