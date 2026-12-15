package com.memoryjar.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.memoryjar.backend.models.MemoryUser;

import java.util.Optional;

@Repository
public interface MemoryUserRepository extends JpaRepository<MemoryUser, Long> {
    Optional<MemoryUser> findByEmail(String email);
    Boolean existsByEmail(String email);
}
