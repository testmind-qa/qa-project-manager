package com.testmind.gestorpro.service;

import com.testmind.gestorpro.dto.ClientDTO;
import com.testmind.gestorpro.entity.Client;
import com.testmind.gestorpro.exception.ClientDeletionException;
import com.testmind.gestorpro.mapper.ClientMapper;
import com.testmind.gestorpro.repository.ClientRepository;
import com.testmind.gestorpro.repository.ProjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ClientService {
    private final ClientRepository clientRepository;
    private final ProjectRepository projectRepository;
    private final ClientMapper clientMapper;

    public ClientService(ClientRepository clientRepository,
                         ProjectRepository projectRepository,
                         ClientMapper clientMapper) {
        this.clientRepository = clientRepository;
        this.projectRepository = projectRepository;
        this.clientMapper = clientMapper;
    }

    public ClientDTO criar(ClientDTO dto) {
        Client entity = clientMapper.toEntity(dto);
        return clientMapper.toDto(clientRepository.save(entity));
    }

    public List<ClientDTO> listarTodos() {
        return clientRepository.findAll()
                .stream()
                .map(clientMapper::toDto)
                .toList();
    }

    public Map<String, Object> getClientStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalClients", clientRepository.count());
        stats.put("projectsPerClient", clientRepository.countProjectsByClient());
        stats.put("lastProjectDates", clientRepository.findLastProjectDatesByClient());
        return stats;
    }

    @Transactional
    public void excluir(Long id) {
        if (projectRepository.existsByClientId(id)) {
            throw new ClientDeletionException("Não é possível excluir o cliente pois há projetos vinculados a ele.");
        }
        clientRepository.deleteById(id);
    }
}
