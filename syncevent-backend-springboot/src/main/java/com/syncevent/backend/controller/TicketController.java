package com.syncevent.backend.controller;

import com.syncevent.backend.payload.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/tickets")
public class TicketController {

    @GetMapping
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getAllTickets() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Tickets retrieved successfully"));
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<ApiResponse> getTicketsByEvent(@PathVariable Long eventId) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Event tickets retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse> createTicket() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Ticket created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse> updateTicket(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Ticket updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<ApiResponse> deleteTicket(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Ticket deleted successfully"));
    }
}