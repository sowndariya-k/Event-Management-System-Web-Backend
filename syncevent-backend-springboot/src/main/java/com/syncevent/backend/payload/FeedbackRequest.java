package com.syncevent.backend.payload;

import jakarta.validation.constraints.Size;

public class FeedbackRequest {

    @Size(max = 1000)
    private String comment;

    private Integer rating;

    private Long eventId;

    // Getters and setters
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public Long getEventId() { return eventId; }
    public void setEventId(Long eventId) { this.eventId = eventId; }
}