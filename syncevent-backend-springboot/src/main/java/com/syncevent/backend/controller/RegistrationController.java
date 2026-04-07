package com.syncevent.backend.controller;

import com.syncevent.backend.payload.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/registrations")
public class RegistrationController {

    @GetMapping
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getAllRegistrations() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Registrations retrieved successfully"));
    }

    @GetMapping("/mine")
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse> getMyRegistrations() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "User registrations retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse> createRegistration() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Registration created successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse> cancelRegistration(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Registration cancelled successfully"));
    }
}