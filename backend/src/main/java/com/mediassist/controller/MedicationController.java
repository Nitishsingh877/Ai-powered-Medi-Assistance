package com.mediassist.controller;

import com.mediassist.model.Medication;
import com.mediassist.service.MedicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/medications")
@CrossOrigin(origins = "http://localhost:5173")
public class MedicationController {

    @Autowired
    private MedicationService medicationService;

    @PostMapping("/user/{userId}")
    public ResponseEntity<Medication> addMedication(
            @RequestBody Medication medication,
            @PathVariable String userId,
            Authentication auth) {
        
        String currentUserId = auth.getName();
        if (!currentUserId.equals(userId)) {
            return ResponseEntity.notFound().build();
        }
        
        Medication saved = medicationService.addMedication(medication, userId);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Medication>> getUserMedications(
            @PathVariable String userId,
            Authentication auth) {
        
        String currentUserId = auth.getName();
        if (!currentUserId.equals(userId)) {
            return ResponseEntity.notFound().build();
        }
        
        List<Medication> medications = medicationService.getUserMedications(userId);
        return ResponseEntity.ok(medications);
    }

    @PutMapping("/{medicationId}")
    public ResponseEntity<Medication> updateMedication(
            @PathVariable String medicationId,
            @RequestBody Medication medication) {
        
        Medication updated = medicationService.updateMedication(medicationId, medication);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{medicationId}")
    public ResponseEntity<Void> deleteMedication(@PathVariable String medicationId) {
        medicationService.deleteMedication(medicationId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Medication> getMedication(@PathVariable String id) {
        Medication medication = medicationService.getMedicationById(id);
        if (medication != null) {
            return ResponseEntity.ok(medication);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/prescribe/{patientId}")
    public ResponseEntity<Medication> prescribeMedication(
            @RequestBody Medication medication,
            @PathVariable String patientId,
            Authentication auth) {
        
        String doctorId = auth.getName();
        Medication prescribed = medicationService.prescribeMedication(medication, patientId, doctorId);
        return ResponseEntity.ok(prescribed);
    }
}