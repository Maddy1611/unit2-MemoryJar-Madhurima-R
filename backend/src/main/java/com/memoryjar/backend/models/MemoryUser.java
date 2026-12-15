package com.memoryjar.backend.models;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Column;

import java.util.List;
import java.util.ArrayList;
import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
public class MemoryUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;

    @Column(nullable = false, unique = true)
    private String email;
    private String password;
    private String role = "USER";

    @OneToMany (mappedBy = "memoryUser") //One user can have many memory spaces
    @JsonManagedReference("user-memorySpaces")
    private List<MemorySpace> memorySpaces = new ArrayList<MemorySpace>();

    public MemoryUser() {
    }

    public MemoryUser(Long id, String username, String email, String password) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.password = password;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public List<MemorySpace> getMemorySpaces() {
        return memorySpaces;
    }

    public void setMemorySpaces(List<MemorySpace> memorySpaces) {
        this.memorySpaces = memorySpaces;
    }

    public void addMemorySpace(MemorySpace memorySpace) {
        memorySpaces.add(memorySpace);
        memorySpace.setMemoryUser(this);
    }


}