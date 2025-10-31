package com.testmind.gestorpro.mapper;

import com.testmind.gestorpro.dto.ProjectDTO;
import com.testmind.gestorpro.entity.Project;
import com.testmind.gestorpro.entity.Client;
import org.mapstruct.*;
import com.testmind.gestorpro.config.MapStructConfig;

@Mapper(config = MapStructConfig.class)
public interface ProjectMapper {

    @Mapping(source = "client.id", target = "clientId")
    ProjectDTO toDto(Project entity);

    @Mapping(source = "clientId", target = "client", qualifiedByName = "clientFromId")
    Project toEntity(ProjectDTO dto);

    @Named("clientFromId")
    default Client clientFromId(Long id) {
        if (id == null) return null;
        Client c = new Client();
        c.setId(id);
        return c;
    }
}
