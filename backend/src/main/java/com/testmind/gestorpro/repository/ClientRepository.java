package com.testmind.gestorpro.repository;

import com.testmind.gestorpro.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Map;

public interface ClientRepository extends JpaRepository<Client, Long> {

    // número de projetos por cliente
    @Query("SELECT c.name AS label, COUNT(p) AS value " +
            "FROM Client c LEFT JOIN Project p ON p.client = c " +
            "GROUP BY c.name")
    List<Map<String, Object>> countProjectsByClient();

    // data do último projeto criado por cliente
    @Query("SELECT c.name AS label, MAX(p.createdAt) AS lastProjectDate " +
            "FROM Client c LEFT JOIN Project p ON p.client = c " +
            "GROUP BY c.name")
    List<Map<String, Object>> findLastProjectDatesByClient();
}