package com.mediassist.controller;

import com.mediassist.model.DoctorReview;
import com.mediassist.repository.DoctorReviewRepository;
import com.mediassist.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/reviews")
@CrossOrigin(origins = "http://localhost:5173")
public class DoctorReviewController {

    @Autowired
    private DoctorReviewRepository reviewRepository;
    
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/doctor/{doctorId}")
    public ResponseEntity<DoctorReview> addReview(
            @PathVariable String doctorId,
            @RequestBody DoctorReview review,
            Authentication auth) {
        
        String patientId = auth.getName();
        
        // Check if already reviewed this appointment
        if (reviewRepository.existsByAppointmentId(review.getAppointmentId())) {
            return ResponseEntity.badRequest().build();
        }
        
        review.setDoctorId(doctorId);
        review.setPatientId(patientId);
        
        // Get patient name
        userRepository.findById(patientId).ifPresent(user -> 
            review.setPatientName(user.getName())
        );
        
        DoctorReview saved = reviewRepository.save(review);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<DoctorReview>> getDoctorReviews(@PathVariable String doctorId) {
        List<DoctorReview> reviews = reviewRepository.findByDoctorIdOrderByCreatedAtDesc(doctorId);
        return ResponseEntity.ok(reviews);
    }

    @GetMapping("/doctor/{doctorId}/stats")
    public ResponseEntity<Map<String, Object>> getDoctorStats(@PathVariable String doctorId) {
        List<DoctorReview> reviews = reviewRepository.findByDoctorId(doctorId);
        
        if (reviews.isEmpty()) {
            return ResponseEntity.ok(Map.of(
                "averageRating", 0.0,
                "totalReviews", 0
            ));
        }
        
        double average = reviews.stream().mapToInt(DoctorReview::getRating).average().orElse(0.0);
        
        return ResponseEntity.ok(Map.of(
            "averageRating", Math.round(average * 10.0) / 10.0,
            "totalReviews", reviews.size()
        ));
    }
}