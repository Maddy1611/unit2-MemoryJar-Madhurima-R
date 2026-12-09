package com.memoryjar.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.memoryjar.backend.models.MemoryUser;

@Repository
public interface MemoryUserRepository extends JpaRepository<MemoryUser, Long> {
}
