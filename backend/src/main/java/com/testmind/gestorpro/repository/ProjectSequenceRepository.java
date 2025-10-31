package com.testmind.gestorpro.repository;

import  com.testmind.gestorpro.entity.ProjectSequence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import jakarta.persistence.LockModeType;
import java.util.Optional;

public interface ProjectSequenceRepository extends JpaRepository<ProjectSequence, String> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<ProjectSequence> findById(String systemType);
}