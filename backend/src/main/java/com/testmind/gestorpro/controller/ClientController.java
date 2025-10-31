package com.testmind.gestorpro.controller;

import com.testmind.gestorpro.entity.Client;
import com.testmind.gestorpro.repository.ClientRepository;
import com.testmind.gestorpro.service.ClientService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/clients")
public class ClientController {
    private final ClientRepository repo;
    private final ClientService service;

    public ClientController(ClientRepository repo, ClientService service) {
        this.repo = repo;
        this.service = service;
    }

    @GetMapping
    public List<Client> list() {
        return repo.findAll();
    }

    @GetMapping("/paged")
    public Page<Client> listPaged(@RequestParam(defaultValue = "0") int page,
                                  @RequestParam(defaultValue = "10") int size) {
        return repo.findAll(PageRequest.of(page, size));
    }

    @GetMapping("/stats")
    public Map<String, Object> getClientStats() {
        return service.getClientStats();
    }

    @PostMapping
    public ResponseEntity<Client> create(@Valid @RequestBody Client client) {
        client.setCreatedAt(Instant.now());
        Client saved = repo.save(client);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
