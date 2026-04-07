package com.syncevent.backend;

import com.syncevent.backend.entity.Role;
import com.syncevent.backend.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class SyncEventBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(SyncEventBackendApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedRoles(RoleRepository roleRepository) {
        return args -> {
            if (roleRepository.count() == 0) {
                roleRepository.save(new Role("ADMIN"));
                roleRepository.save(new Role("ATTENDEE"));
                roleRepository.save(new Role("ORGANIZER"));
            }
        };
    }
}
