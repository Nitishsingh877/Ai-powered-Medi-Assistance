package com.mediassist.controller;

import com.mediassist.dto.*;
import com.mediassist.model.User;
import com.mediassist.repository.UserRepository;
import com.mediassist.util.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;
import java.util.Set;
import java.util.HashSet;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Email already exists");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setName(request.getName());
        user.setAge(request.getAge());
        user.setGender(request.getGender());
        user.setPhone(request.getPhone());
        user.setSpecialization(request.getSpecialization());
        user.setLicenseNumber(request.getLicenseNumber());
        
        // Set roles
        Set<User.Role> userRoles = new HashSet<>();
        if (request.getRoles() != null && !request.getRoles().isEmpty()) {
            userRoles.addAll(request.getRoles());
        } else {
            userRoles.add(User.Role.USER);
        }
        user.setRoles(userRoles);

        User savedUser = userRepository.save(user);

        Set<String> roleStrings = new HashSet<>();
        for (User.Role role : savedUser.getRoles()) {
            roleStrings.add(role.name());
        }

        String token = jwtUtil.generateToken(savedUser.getId(), savedUser.getEmail(), roleStrings);

        return ResponseEntity.ok(new AuthResponse(token, savedUser.getId(), savedUser.getEmail(), 
                                                savedUser.getName(), savedUser.getRoles()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        
        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }
        
        User user = userOpt.get();
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return ResponseEntity.badRequest().body("Invalid password");
        }

        Set<String> roleStrings = new HashSet<>();
        for (User.Role role : user.getRoles()) {
            roleStrings.add(role.name());
        }

        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), roleStrings);

        return ResponseEntity.ok(new AuthResponse(token, user.getId(), user.getEmail(), 
                                                user.getName(), user.getRoles()));
    }
}