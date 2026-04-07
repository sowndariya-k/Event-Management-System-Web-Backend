package com.syncevent.backend.controller;

import com.syncevent.backend.entity.Venue;
import com.syncevent.backend.exception.ResourceNotFoundException;
import com.syncevent.backend.payload.ApiResponse;
import com.syncevent.backend.payload.VenueRequest;
import com.syncevent.backend.repository.VenueRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/v1/venues")
public class VenueController {

    private final VenueRepository venueRepository;

    public VenueController(VenueRepository venueRepository) {
        this.venueRepository = venueRepository;
    }

    @GetMapping
    public ResponseEntity<List<Venue>> getAllVenues() {
        List<Venue> venues = venueRepository.findAll();
        return ResponseEntity.ok(venues);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Venue> getVenueById(@PathVariable Long id) {
        Venue venue = venueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Venue not found"));
        return ResponseEntity.ok(venue);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> createVenue(@Valid @RequestBody VenueRequest request) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Venue created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> updateVenue(@PathVariable Long id,
                                                  @Valid @RequestBody VenueRequest request) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Venue updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteVenue(@PathVariable Long id) {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Venue deleted successfully"));
    }
}