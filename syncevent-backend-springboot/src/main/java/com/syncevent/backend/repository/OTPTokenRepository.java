package com.syncevent.backend.repository;

import com.syncevent.backend.entity.OTPToken;
import com.syncevent.backend.entity.OTPType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.Optional;

public interface OTPTokenRepository extends JpaRepository<OTPToken, Long> {
    Optional<OTPToken> findFirstByUserIdAndTokenAndTypeAndUsedFalseAndExpiresAtAfter(Long userId, String token, OTPType type, LocalDateTime now);
}
