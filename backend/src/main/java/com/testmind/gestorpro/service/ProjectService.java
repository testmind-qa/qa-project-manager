package com.testmind.gestorpro.service;

import com.testmind.gestorpro.entity.*;
import com.testmind.gestorpro.repository.*;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.text.DecimalFormat;
import java.time.LocalDate;
import java.util.*;

@Service
public class ProjectService {
    private final ProjectRepository projectRepository;
    private final ProjectSequenceRepository seqRepo;
    private final ClientRepository clientRepo;
    private final DecimalFormat seqFormat = new DecimalFormat("0000");


    public ProjectService(ProjectRepository projectRepository,
                          ProjectSequenceRepository seqRepo,
                          ClientRepository clientRepo) {
        this.projectRepository = projectRepository;
        this.seqRepo = seqRepo;
        this.clientRepo = clientRepo;
    }

    public Page<Project> listProjects(Long clientId, String name, Pageable pageable) {
        if (clientId != null) {
            return projectRepository.findByClientId(clientId, pageable);
        } else if (name != null && !name.isBlank()) {
            return projectRepository.findByNameContainingIgnoreCase(name, pageable);
        } else {
            return projectRepository.findAll(pageable);
        }
    }

    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("byClient", projectRepository.countProjectsByClient());
        stats.put("bySystemType", projectRepository.countProjectsBySystemType());
        stats.put("byEnvironment", projectRepository.countProjectsByEnvironment());
        return stats;
    }

    public Page<Project> searchProjects(String name, String plan, LocalDate startDate, LocalDate endDate, Pageable pageable) {
        Specification<Project> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (name != null && !name.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("name")), "%" + name.toLowerCase() + "%"));
            }
            if (plan != null && !plan.isBlank()) {
                predicates.add(cb.equal(root.get("plan"), plan));
            }
            if (startDate != null && endDate != null) {
                predicates.add(cb.between(root.get("startDate"), startDate, endDate));
            } else if (startDate != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("startDate"), startDate));
            } else if (endDate != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("endDate"), endDate));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return projectRepository.findAll(spec, pageable);
    }

    /** Criar novo projeto */
    @Transactional
    public Project createProject(Project project) {
        if (project.getClient() == null || project.getClient().getId() == null) {
            throw new IllegalArgumentException("Cliente não informado");
        }

        clientRepo.findById(project.getClient().getId())
                .orElseThrow(() -> new IllegalArgumentException("Cliente não encontrado"));

        String prefix = project.getSystemType().getCode();
        long next = nextSequenceFor(prefix);
        String code = prefix + "-" + seqFormat.format(next);
        project.setProjectCode(code);

        project.setCreatedAt(Instant.now());
        return projectRepository.save(project);
    }

    /** Atualizar projeto existente */
    @Transactional
    public Project updateProject(Long id, Project updates) {
        Project existing = projectRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Projeto não encontrado"));

        if (updates.getClient() != null && updates.getClient().getId() != null) {
            Client client = clientRepo.findById(updates.getClient().getId())
                    .orElseThrow(() -> new IllegalArgumentException("Cliente não encontrado"));
            existing.setClient(client);
        }

        existing.setName(updates.getName());
        existing.setSystemType(updates.getSystemType());
        existing.setEnvironment(updates.getEnvironment());
        existing.setPlan(updates.getPlan());
        existing.setSubPlan(updates.getSubPlan());
        existing.setNotes(updates.getNotes());
        existing.setStartDate(updates.getStartDate());
        existing.setEndDate(updates.getEndDate());
        existing.setUpdatedAt(Instant.now());

        return projectRepository.save(existing);
    }

    /** Excluir projeto */
    @Transactional
    public void deleteProject(Long id) {
        if (!projectRepository.existsById(id)) {
            throw new IllegalArgumentException("Projeto não encontrado");
        }
        projectRepository.deleteById(id);
    }

    /** Sequência de códigos */
    private long nextSequenceFor(String prefix) {
        Optional<ProjectSequence> maybe = seqRepo.findById(prefix);
        ProjectSequence seq;
        if (maybe.isPresent()) {
            seq = maybe.get();
            seq.setLastValue(seq.getLastValue() + 1);
        } else {
            seq = new ProjectSequence();
            seq.setSystemType(prefix);
            seq.setLastValue(1L);
        }
        seqRepo.save(seq);
        return seq.getLastValue();
    }
}
