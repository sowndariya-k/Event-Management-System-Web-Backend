package com.syncevent.backend.repository;

import com.syncevent.backend.entity.Offer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OfferRepository extends JpaRepository<Offer, Long> {
    // TODO: Add custom query methods as needed
}