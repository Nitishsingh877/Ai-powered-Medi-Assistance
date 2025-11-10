package com.mediassist.service;

import com.mediassist.model.Medication;
import com.mediassist.repository.MedicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MedicationService {

    @Autowired
    private MedicationRepository medicationRepository;

    public Medication addMedication(Medication medication, String userId) {
        medication.setUserId(userId);
        return medicationRepository.save(medication);
    }

    public List<Medication> getUserMedications(String userId) {
        return medicationRepository.findByUserIdAndActiveTrue(userId);
    }

    public Medication updateMedication(String medicationId, Medication updatedMedication) {
        Medication existing = medicationRepository.findById(medicationId)
            .orElseThrow(() -> new RuntimeException("Medication not found"));

        existing.setName(updatedMedication.getName());
        existing.setDosage(updatedMedication.getDosage());
        existing.setFrequency(updatedMedication.getFrequency());
        existing.setReminderTime(updatedMedication.getReminderTime());
        existing.setInstructions(updatedMedication.getInstructions());
        existing.setStartDate(updatedMedication.getStartDate());
        existing.setEndDate(updatedMedication.getEndDate());

        return medicationRepository.save(existing);
    }

    public void deleteMedication(String medicationId) {
        Medication medication = medicationRepository.findById(medicationId)
            .orElseThrow(() -> new RuntimeException("Medication not found"));
        
        medication.setActive(false);
        medicationRepository.save(medication);
    }

    public Medication getMedicationById(String id) {
        return medicationRepository.findById(id).orElse(null);
    }

    public Medication prescribeMedication(Medication medication, String patientId, String doctorId) {
        medication.setUserId(patientId);
        medication.setDoctorId(doctorId);
        // You might want to fetch doctor name from User repository
        return medicationRepository.save(medication);
    }
}