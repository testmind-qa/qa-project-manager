package com.testmind.gestorpro.integration;

import com.testmind.gestorpro.entity.TestEnvironment;
import com.testmind.gestorpro.entity.*;
import com.testmind.gestorpro.repository.ClientRepository;
import com.testmind.gestorpro.repository.ProjectRepository;
import com.testmind.gestorpro.service.ProjectService;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
@ActiveProfiles("test")
class ProjectIntegrationTest {

    @Autowired
    private ClientRepository clientRepo;

    @Autowired
    private ProjectService projectService;

    @Autowired
    private ProjectRepository projectRepo;

    @Test
    void deveCriarClienteEProjetoComCodigoGerado() {
        // Cria cliente
        Client client = new Client();
        client.setName("Cliente QA");
        client.setEmail("qa@test.com");
        client.setCompany("TestMind");
        client.setPhone("1199999999");
        client.setCreatedAt(Instant.now());
        client = clientRepo.save(client);

        // Cria projeto
        Project p = new Project();
        p.setName("Teste Sistema Web");
        p.setClient(client);
        p.setSystemType(SystemType.WEB);
        p.setEnvironment(TestEnvironment.HOM);
        p.setPlan(Plan.PROJETO);
        p.setSubPlan("pequeno");
        p.setStartDate(LocalDate.now());
        p.setEndDate(LocalDate.now().plusDays(5));
        p.setNotes("Teste inicial");

        Project saved = projectService.createProject(p);

        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getProjectCode()).startsWith("WEB-");
        assertThat(saved.getCreatedAt()).isNotNull();

        System.out.println("Projeto criado com código: " + saved.getProjectCode());
    }
}