package com.syncevent.backend.controller;

import com.syncevent.backend.payload.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/feedback")
public class FeedbackController {

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getAllFeedback() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Feedback retrieved successfully"));
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<ApiResponse> getEventFeedback(@PathVariable Long eventId) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Event feedback retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse> createFeedback() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Feedback created successfully"));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> updateFeedbackStatus(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Feedback status updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteFeedback(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Feedback deleted successfully"));
    }
}