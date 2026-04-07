package com.syncevent.backend.repository;

import com.syncevent.backend.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    // TODO: Add custom query methods as needed
}