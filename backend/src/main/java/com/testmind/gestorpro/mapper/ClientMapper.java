package com.testmind.gestorpro.mapper;

import com.testmind.gestorpro.dto.ClientDTO;
import com.testmind.gestorpro.entity.Client;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import com.testmind.gestorpro.config.MapStructConfig;

@Mapper(config = MapStructConfig.class)
public interface ClientMapper {
    ClientDTO toDto(Client entity);
    Client toEntity(ClientDTO dto);
}
