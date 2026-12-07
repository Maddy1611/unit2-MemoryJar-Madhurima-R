package com.memoryjar.backend.repositories;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.memoryjar.backend.models.MemorySpace;

@Repository
public interface MemorySpaceRepository extends JpaRepository<MemorySpace, Long> {
}
