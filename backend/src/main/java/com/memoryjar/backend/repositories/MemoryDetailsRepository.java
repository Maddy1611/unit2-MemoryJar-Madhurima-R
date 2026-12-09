package com.memoryjar.backend.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.memoryjar.backend.models.MemoryDetails;

@Repository
public interface MemoryDetailsRepository extends JpaRepository<MemoryDetails, Long> {
}
