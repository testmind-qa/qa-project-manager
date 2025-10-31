package com.testmind.gestorpro.security;

import com.testmind.gestorpro.entity.User;
import com.testmind.gestorpro.repository.UserRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository userRepo;

    // 🔧 Construtor explícito para evitar erro de injeção
    public UserDetailsServiceImpl(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User u = userRepo.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado"));

        // 🔒 Garante prefixo ROLE_
        String role = u.getRole().startsWith("ROLE_") ? u.getRole() : "ROLE_" + u.getRole();

        return org.springframework.security.core.userdetails.User
                .builder()
                .username(u.getEmail())
                .password(u.getPassword())
                .authorities(List.of(new SimpleGrantedAuthority(role)))
                .build();
    }
}
