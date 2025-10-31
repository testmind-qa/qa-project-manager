package com.testmind.gestorpro.repository;

import com.testmind.gestorpro.entity.Project;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;


import java.util.List;
import java.util.Map;

public interface ProjectRepository extends JpaRepository<Project, Long>, JpaSpecificationExecutor<Project> {

    boolean existsByClientId(Long clientId);

    Page<Project> findByClientId(Long clientId, Pageable pageable);

    Page<Project> findByNameContainingIgnoreCase(String name, Pageable pageable);

    // estatística 1: total por cliente
    @Query("SELECT p.client.name AS label, COUNT(p) AS value FROM Project p GROUP BY p.client.name")
    List<Map<String, Object>> countProjectsByClient();

    // estatística 2: total por tipo de sistema
    @Query("SELECT p.systemType AS label, COUNT(p) AS value FROM Project p GROUP BY p.systemType")
    List<Map<String, Object>> countProjectsBySystemType();

    // estatística 3: total por ambiente
    @Query("SELECT p.environment AS label, COUNT(p) AS value FROM Project p GROUP BY p.environment")
    List<Map<String, Object>> countProjectsByEnvironment();

    // --- Dashboard Aggregations ---
    @Query("SELECT p.plan AS plan, COUNT(p) AS total FROM Project p GROUP BY p.plan ORDER BY p.plan")
    List<Map<String, Object>> countGroupByPlan();

    @Query("SELECT p.systemType AS systemType, COUNT(p) AS total FROM Project p GROUP BY p.systemType ORDER BY p.systemType")
    List<Map<String, Object>> countGroupBySystemType();

    @Query("SELECT p.status AS status, COUNT(p) AS total FROM Project p GROUP BY p.status ORDER BY p.status")
    List<Map<String, Object>> countGroupByStatus();

    @Query("SELECT FUNCTION('to_char', p.createdAt, 'YYYY-MM') AS month, COUNT(p) AS total " +
            "FROM Project p GROUP BY FUNCTION('to_char', p.createdAt, 'YYYY-MM') ORDER BY month")
    List<Map<String, Object>> countGroupByMonth();

    @Query("SELECT COUNT(p) FROM Project p WHERE p.status = 'ATIVO'")
    long countActiveProjects();
}
