package com.syncevent.backend.payload;

import jakarta.validation.constraints.NotBlank;

public class StatusUpdateRequest {

    @NotBlank
    private String status;

    // Getters and setters
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}