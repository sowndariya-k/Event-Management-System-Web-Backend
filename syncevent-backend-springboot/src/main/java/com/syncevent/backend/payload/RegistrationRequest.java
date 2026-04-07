package com.syncevent.backend.payload;

import jakarta.validation.constraints.NotNull;

public class RegistrationRequest {

    @NotNull
    private Long eventId;

    @NotNull
    private Long ticketId;

    @NotNull
    private Integer quantity;

    private String offerCode;

    // Getters and setters
    public Long getEventId() { return eventId; }
    public void setEventId(Long eventId) { this.eventId = eventId; }

    public Long getTicketId() { return ticketId; }
    public void setTicketId(Long ticketId) { this.ticketId = ticketId; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public String getOfferCode() { return offerCode; }
    public void setOfferCode(String offerCode) { this.offerCode = offerCode; }
}