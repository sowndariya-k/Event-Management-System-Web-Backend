package com.syncevent.backend.payload;

public class JwtAuthenticationResponse {
    private String accessToken;
    private String tokenType = "Bearer";
    private Long userId;
    private String email;
    private String roleName;

    public JwtAuthenticationResponse(String accessToken, Long userId, String email, String roleName) {
        this.accessToken = accessToken;
        this.userId = userId;
        this.email = email;
        this.roleName = roleName;
    }

    public String getAccessToken() {
        return accessToken;
    }

    public String getTokenType() {
        return tokenType;
    }

    public Long getUserId() {
        return userId;
    }

    public String getEmail() {
        return email;
    }

    public String getRoleName() {
        return roleName;
    }
}
