package com.syncevent.backend.payload;

import jakarta.validation.constraints.NotNull;

public class PaymentRequest {

    @NotNull
    private Long registrationId;

    @NotNull
    private String paymentMethod;

    // Getters and setters
    public Long getRegistrationId() { return registrationId; }
    public void setRegistrationId(Long registrationId) { this.registrationId = registrationId; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
}