package com.mediassist.controller;

import com.mediassist.dto.SymptomCheckRequest;
import com.mediassist.dto.SymptomCheckResponse;
import com.mediassist.model.SymptomCheck;
import com.mediassist.service.SymptomCheckService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/symptoms")
@CrossOrigin(origins = "http://localhost:5173")
public class SymptomController {

    @Autowired
    private SymptomCheckService symptomCheckService;

    @PostMapping("/check")
    public ResponseEntity<SymptomCheckResponse> checkSymptoms(
            @Valid @RequestBody SymptomCheckRequest request,
            Authentication auth) {
        
        String userId = auth != null ? auth.getName() : null;
        SymptomCheckResponse response = symptomCheckService.checkSymptoms(request, userId);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/history/{userId}")
    public ResponseEntity<List<SymptomCheck>> getSymptomHistory(
            @PathVariable String userId,
            Authentication auth) {
        
        String currentUserId = auth.getName();
        if (!currentUserId.equals(userId)) {
            return ResponseEntity.notFound().build();
        }
        
        List<SymptomCheck> history = symptomCheckService.getUserSymptomHistory(userId);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/{id}")
    public ResponseEntity<SymptomCheck> getSymptomCheck(@PathVariable String id) {
        SymptomCheck symptomCheck = symptomCheckService.getSymptomCheckById(id);
        if (symptomCheck != null) {
            return ResponseEntity.ok(symptomCheck);
        }
        return ResponseEntity.notFound().build();
    }
}