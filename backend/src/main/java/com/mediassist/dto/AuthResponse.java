package com.mediassist.dto;

import com.mediassist.model.User;
import java.util.Set;

public class AuthResponse {
    private String token;
    private String userId;
    private String email;
    private String name;
    private Set<User.Role> roles;

    public AuthResponse(String token, String userId, String email, String name, Set<User.Role> roles) {
        this.token = token;
        this.userId = userId;
        this.email = email;
        this.name = name;
        this.roles = roles;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Set<User.Role> getRoles() { return roles; }
    public void setRoles(Set<User.Role> roles) { this.roles = roles; }
}