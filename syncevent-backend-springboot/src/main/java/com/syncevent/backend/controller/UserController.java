package com.syncevent.backend.controller;

import com.syncevent.backend.config.UserPrincipal;
import com.syncevent.backend.entity.Role;
import com.syncevent.backend.entity.User;
import com.syncevent.backend.entity.UserStatus;
import com.syncevent.backend.exception.BadRequestException;
import com.syncevent.backend.exception.ResourceNotFoundException;
import com.syncevent.backend.payload.ApiResponse;
import com.syncevent.backend.payload.ChangePasswordRequest;
import com.syncevent.backend.payload.UpdateProfileRequest;
import com.syncevent.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/me")
    public ResponseEntity<User> getMe(@AuthenticationPrincipal UserPrincipal currentUser) {
        User user = userRepository.findById(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return ResponseEntity.ok(user);
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse> updateProfile(@AuthenticationPrincipal UserPrincipal currentUser,
                                                     @Valid @RequestBody UpdateProfileRequest request) {
        User user = userRepository.findById(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());
        user.setBio(request.getBio());
        user.setGender(request.getGender() == null ? null : request.getGender());
        if (user.getRole().getName().equals("ORGANIZER") && request.getOrgName() != null) {
            user.setOrgName(request.getOrgName());
        }
        userRepository.save(user);
        return ResponseEntity.ok(new ApiResponse(true, "Profile updated"));
    }

    @DeleteMapping("/me")
    public ResponseEntity<ApiResponse> deactivateAccount(@AuthenticationPrincipal UserPrincipal currentUser) {
        User user = userRepository.findById(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setStatus(UserStatus.INACTIVE);
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);

        return ResponseEntity.ok(new ApiResponse(true, "Account deactivated successfully"));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> updateUserStatus(@PathVariable Long id,
                                                        @RequestParam UserStatus status) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setStatus(status);
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);

        return ResponseEntity.ok(new ApiResponse(true, "User status updated successfully"));
    }

    @PutMapping("/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> updateUserRole(@PathVariable Long id,
                                                      @RequestParam String roleName) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Note: In a real implementation, you'd have a RoleRepository to find the role
        // For now, we'll create a simple role object
        Role role = new Role();
        role.setName(roleName.toUpperCase());

        user.setRole(role);
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);

        return ResponseEntity.ok(new ApiResponse(true, "User role updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteUser(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        userRepository.delete(user);
        return ResponseEntity.ok(new ApiResponse(true, "User deleted successfully"));
    }

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getUserStats() {
        long totalUsers = userRepository.count();
        long activeUsers = userRepository.findAll().stream()
                .filter(user -> user.getStatus() == UserStatus.ACTIVE)
                .count();
        long organizers = userRepository.findAll().stream()
                .filter(user -> "ORGANIZER".equals(user.getRole().getName()))
                .count();
        long attendees = userRepository.findAll().stream()
                .filter(user -> "ATTENDEE".equals(user.getRole().getName()))
                .count();

        return ResponseEntity.ok(new ApiResponse(true, String.format(
                "Total Users: %d, Active Users: %d, Organizers: %d, Attendees: %d",
                totalUsers, activeUsers, organizers, attendees)));
    }
}
