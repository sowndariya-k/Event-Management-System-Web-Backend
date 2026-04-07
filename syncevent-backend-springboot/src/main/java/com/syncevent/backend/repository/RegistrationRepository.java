package com.syncevent.backend.repository;

import com.syncevent.backend.entity.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    // TODO: Add custom query methods as needed
}