package com.syncevent.backend.repository;

import com.syncevent.backend.entity.RefreshToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {
    List<RefreshToken> findByUserIdAndRevokedFalse(Long userId);
    Optional<RefreshToken> findByTokenHash(String tokenHash);
}
