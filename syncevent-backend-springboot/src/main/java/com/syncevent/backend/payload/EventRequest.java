package com.syncevent.backend.payload;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class EventRequest {

    @NotBlank
    @Size(max = 200)
    private String title;

    @Size(max = 1000)
    private String description;

    @Size(max = 5000)
    private String fullDescription;

    private String bannerImage;

    @NotNull
    private Integer capacity;

    @NotNull
    private String startDatetime;

    @NotNull
    private String endDatetime;

    private String regDeadline;

    private Boolean isFeatured = false;

    @NotNull
    private Long categoryId;

    @NotNull
    private Long venueId;

    // Getters and setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getFullDescription() { return fullDescription; }
    public void setFullDescription(String fullDescription) { this.fullDescription = fullDescription; }

    public String getBannerImage() { return bannerImage; }
    public void setBannerImage(String bannerImage) { this.bannerImage = bannerImage; }

    public Integer getCapacity() { return capacity; }
    public void setCapacity(Integer capacity) { this.capacity = capacity; }

    public String getStartDatetime() { return startDatetime; }
    public void setStartDatetime(String startDatetime) { this.startDatetime = startDatetime; }

    public String getEndDatetime() { return endDatetime; }
    public void setEndDatetime(String endDatetime) { this.endDatetime = endDatetime; }

    public String getRegDeadline() { return regDeadline; }
    public void setRegDeadline(String regDeadline) { this.regDeadline = regDeadline; }

    public Boolean getIsFeatured() { return isFeatured; }
    public void setIsFeatured(Boolean isFeatured) { this.isFeatured = isFeatured; }

    public Long getCategoryId() { return categoryId; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }

    public Long getVenueId() { return venueId; }
    public void setVenueId(Long venueId) { this.venueId = venueId; }
}