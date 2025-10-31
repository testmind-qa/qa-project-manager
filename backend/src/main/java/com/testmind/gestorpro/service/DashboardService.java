package com.testmind.gestorpro.service;


import com.testmind.gestorpro.repository.ClientRepository;
import com.testmind.gestorpro.repository.ProjectRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.*;

@Service
public class DashboardService {

    private final ProjectRepository projectRepository;
    private final ClientRepository clientRepository;

    @PersistenceContext
    private EntityManager em;

    public DashboardService(ProjectRepository projectRepository, ClientRepository clientRepository) {
        this.projectRepository = projectRepository;
        this.clientRepository = clientRepository;
    }

    // --- 1️⃣ Resumo geral (cards da dashboard)
    public Map<String, Object> summary() {
        Map<String, Object> result = new HashMap<>();
        result.put("totalProjects", projectRepository.count());
        result.put("totalClients", clientRepository.count());
        result.put("activeProjects", projectRepository.countProjectsByEnvironment());
        return result;
    }

    // --- 2️⃣ Projetos por plano (pizza)
    public List<Map<String, Object>> projectsByPlan(Long clientId, LocalDate from, LocalDate to) {
        StringBuilder sql = new StringBuilder(
                "SELECT p.plan, COUNT(p.id) FROM Project p WHERE 1=1"
        );

        Map<String, Object> params = new HashMap<>();

        if (clientId != null) {
            sql.append(" AND p.client.id = :clientId");
            params.put("clientId", clientId);
        }

        if (from != null) {
            sql.append(" AND p.createdAt >= :from");
            params.put("from", from.atStartOfDay()); // ✅ conversão correta
        }

        if (to != null) {
            sql.append(" AND p.createdAt <= :to");
            params.put("to", to.atTime(LocalTime.MAX)); // ✅ conversão correta
        }

        sql.append(" GROUP BY p.plan ORDER BY p.plan");

        Query query = em.createQuery(sql.toString());
        params.forEach(query::setParameter);

        List<Object[]> list = query.getResultList();

        List<Map<String, Object>> result = new ArrayList<>();
        for (Object[] row : list) {
            Map<String, Object> map = new HashMap<>();
            map.put("plan", row[0]);
            map.put("count", row[1]);
            result.add(map);
        }

        return result;
    }

    // --- 3️⃣ Projetos por tipo de sistema (barras)
    public List<Map<String, Object>> projectsBySystemType(Long clientId, LocalDate from, LocalDate to) {
        StringBuilder sql = new StringBuilder(
                "SELECT p.systemType, COUNT(p.id) FROM Project p WHERE 1=1"
        );

        Map<String, Object> params = new HashMap<>();

        if (clientId != null) {
            sql.append(" AND p.client.id = :clientId");
            params.put("clientId", clientId);
        }

        if (from != null) {
            sql.append(" AND p.createdAt >= :from");
            params.put("from", from.atStartOfDay());
        }

        if (to != null) {
            sql.append(" AND p.createdAt <= :to");
            params.put("to", to.atTime(LocalTime.MAX));
        }

        sql.append(" GROUP BY p.systemType ORDER BY p.systemType");

        Query query = em.createQuery(sql.toString());
        params.forEach(query::setParameter);

        List<Object[]> list = query.getResultList();

        List<Map<String, Object>> result = new ArrayList<>();
        for (Object[] row : list) {
            Map<String, Object> map = new HashMap<>();
            map.put("systemType", row[0]);
            map.put("count", row[1]);
            result.add(map);
        }

        return result;
    }

    // --- 4️⃣ Projetos por mês (linha)
    public List<Map<String, Object>> projectsByMonth(Long clientId, LocalDate from, LocalDate to) {
        StringBuilder sql = new StringBuilder(
                "SELECT FUNCTION('MONTH', p.createdAt), COUNT(p.id) FROM Project p WHERE 1=1"
        );

        Map<String, Object> params = new HashMap<>();

        if (clientId != null) {
            sql.append(" AND p.client.id = :clientId");
            params.put("clientId", clientId);
        }

        if (from != null) {
            sql.append(" AND p.createdAt >= :from");
            params.put("from", from.atStartOfDay());
        }

        if (to != null) {
            sql.append(" AND p.createdAt <= :to");
            params.put("to", to.atTime(LocalTime.MAX));
        }

        sql.append(" GROUP BY FUNCTION('MONTH', p.createdAt) ORDER BY FUNCTION('MONTH', p.createdAt)");

        Query query = em.createQuery(sql.toString());
        params.forEach(query::setParameter);

        List<Object[]> list = query.getResultList();

        List<Map<String, Object>> result = new ArrayList<>();
        for (Object[] row : list) {
            Map<String, Object> map = new HashMap<>();
            map.put("month", row[0]);
            map.put("count", row[1]);
            result.add(map);
        }

        return result;
    }
}
