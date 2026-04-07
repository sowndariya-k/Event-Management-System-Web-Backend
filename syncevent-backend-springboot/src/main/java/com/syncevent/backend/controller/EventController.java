package com.syncevent.backend.controller;

import com.syncevent.backend.payload.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/events")
public class EventController {

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse> getAllEvents() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Events retrieved successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getEventById(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Event retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse> createEvent() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Event created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse> updateEvent(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Event updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse> deleteEvent(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Event deleted successfully"));
    }
}