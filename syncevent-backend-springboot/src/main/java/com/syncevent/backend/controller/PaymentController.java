package com.syncevent.backend.controller;

import com.syncevent.backend.payload.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> getAllPayments() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Payments retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse> createPayment() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Payment created successfully"));
    }

    @PostMapping("/verify")
    @PreAuthorize("hasRole('ATTENDEE')")
    public ResponseEntity<ApiResponse> verifyPayment() {
        // Implementation would go here
        return ResponseEntity.ok(new ApiResponse(true, "Payment verified successfully"));
    }
}