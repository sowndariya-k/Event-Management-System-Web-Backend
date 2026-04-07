package com.syncevent.backend.service;

import com.syncevent.backend.config.JwtTokenProvider;
import com.syncevent.backend.entity.*;
import com.syncevent.backend.payload.ApiResponse;
import com.syncevent.backend.payload.JwtAuthenticationResponse;
import com.syncevent.backend.payload.LoginRequest;
import com.syncevent.backend.payload.RegisterRequest;
import com.syncevent.backend.payload.ResetPasswordRequest;
import com.syncevent.backend.payload.VerifyOtpRequest;
import com.syncevent.backend.repository.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Random;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final OTPTokenRepository otpTokenRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthService(UserRepository userRepository,
                       RoleRepository roleRepository,
                       OTPTokenRepository otpTokenRepository,
                       RefreshTokenRepository refreshTokenRepository,
                       PasswordEncoder passwordEncoder,
                       JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.otpTokenRepository = otpTokenRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    @Transactional
    public ApiResponse register(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return new ApiResponse(false, "User already exists with this email");
        }

        Role role = roleRepository.findByName(request.getRoleName().toUpperCase())
                .orElseThrow(() -> new RuntimeException("Invalid role provided"));

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setGender(request.getGender() == null ? null : Gender.valueOf(request.getGender()));
        user.setRole(role);
        user.setOrgName(request.getOrgName());
        user.setStatus(role.getName().equals("ORGANIZER") ? UserStatus.PENDING_VERIFICATION : UserStatus.ACTIVE);
        userRepository.save(user);

        OTPToken otpToken = new OTPToken();
        otpToken.setUser(user);
        otpToken.setToken(generateOtp());
        otpToken.setType(OTPType.EMAIL_VERIFY);
        otpToken.setExpiresAt(LocalDateTime.now().plusMinutes(10));
        otpTokenRepository.save(otpToken);

        System.out.println("[MOCK EMAIL] OTP for " + user.getEmail() + " is " + otpToken.getToken());

        return new ApiResponse(true, "Registration successful. Please check your email for the OTP.");
    }

    @Transactional
    public ApiResponse verifyOtp(VerifyOtpRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        OTPToken otpToken = otpTokenRepository.findFirstByUserIdAndTokenAndTypeAndUsedFalseAndExpiresAtAfter(
                        user.getId(), request.getOtp(), OTPType.EMAIL_VERIFY, LocalDateTime.now())
                .orElseThrow(() -> new RuntimeException("Invalid or expired OTP"));

        otpToken.setUsed(true);
        otpTokenRepository.save(otpToken);

        user.setEmailVerified(true);
        userRepository.save(user);

        return new ApiResponse(true, "Email successfully verified");
    }

    public JwtAuthenticationResponse authenticate(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Invalid credentials");
        }

        if (user.getStatus() == UserStatus.BANNED || user.getStatus() == UserStatus.INACTIVE) {
            throw new RuntimeException("Account is blocked or inactive");
        }

        if (!Boolean.TRUE.equals(user.getEmailVerified())) {
            throw new RuntimeException("Please verify your email before logging in.");
        }

        String jwt = tokenProvider.generateToken(user.getId(), user.getRole().getName());
        return new JwtAuthenticationResponse(jwt, user.getId(), user.getEmail(), user.getRole().getName());
    }

    public JwtAuthenticationResponse refreshToken(String token) {
        if (token == null || !token.startsWith("Bearer ")) {
            throw new RuntimeException("Invalid token format");
        }

        String jwt = token.substring(7);
        if (!tokenProvider.validateToken(jwt)) {
            throw new RuntimeException("Invalid or expired token");
        }

        Long userId = tokenProvider.getUserIdFromToken(jwt);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String newJwt = tokenProvider.generateToken(user.getId(), user.getRole().getName());
        return new JwtAuthenticationResponse(newJwt, user.getId(), user.getEmail(), user.getRole().getName());
    }

    @Transactional
    public ApiResponse forgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with this email"));

        // Invalidate any existing password reset tokens
        otpTokenRepository.findAll().stream()
                .filter(token -> token.getUser().getId().equals(user.getId()) &&
                               token.getType() == OTPType.PASSWORD_RESET &&
                               !Boolean.TRUE.equals(token.getUsed()) &&
                               token.getExpiresAt().isAfter(LocalDateTime.now()))
                .forEach(token -> {
                    token.setUsed(true);
                    otpTokenRepository.save(token);
                });

        OTPToken otpToken = new OTPToken();
        otpToken.setUser(user);
        otpToken.setToken(generateOtp());
        otpToken.setType(OTPType.PASSWORD_RESET);
        otpToken.setExpiresAt(LocalDateTime.now().plusMinutes(10));
        otpTokenRepository.save(otpToken);

        System.out.println("[MOCK EMAIL] Password reset OTP for " + user.getEmail() + " is " + otpToken.getToken());

        return new ApiResponse(true, "Password reset OTP sent to your email");
    }

    @Transactional
    public ApiResponse resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        OTPToken otpToken = otpTokenRepository.findFirstByUserIdAndTokenAndTypeAndUsedFalseAndExpiresAtAfter(
                        user.getId(), request.getOtp(), OTPType.PASSWORD_RESET, LocalDateTime.now())
                .orElseThrow(() -> new RuntimeException("Invalid or expired OTP"));

        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        otpToken.setUsed(true);
        otpTokenRepository.save(otpToken);

        return new ApiResponse(true, "Password reset successfully");
    }

    @Transactional
    public ApiResponse resendVerification(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (Boolean.TRUE.equals(user.getEmailVerified())) {
            return new ApiResponse(false, "Email is already verified");
        }

        // Invalidate any existing verification tokens
        otpTokenRepository.findAll().stream()
                .filter(token -> token.getUser().getId().equals(user.getId()) &&
                               token.getType() == OTPType.EMAIL_VERIFY &&
                               !Boolean.TRUE.equals(token.getUsed()) &&
                               token.getExpiresAt().isAfter(LocalDateTime.now()))
                .forEach(token -> {
                    token.setUsed(true);
                    otpTokenRepository.save(token);
                });

        OTPToken otpToken = new OTPToken();
        otpToken.setUser(user);
        otpToken.setToken(generateOtp());
        otpToken.setType(OTPType.EMAIL_VERIFY);
        otpToken.setExpiresAt(LocalDateTime.now().plusMinutes(10));
        otpTokenRepository.save(otpToken);

        System.out.println("[MOCK EMAIL] New verification OTP for " + user.getEmail() + " is " + otpToken.getToken());

        return new ApiResponse(true, "Verification OTP sent to your email");
    }

    private String generateOtp() {
        Random random = new Random();
        int value = 100000 + random.nextInt(900000);
        return String.valueOf(value);
    }
}
