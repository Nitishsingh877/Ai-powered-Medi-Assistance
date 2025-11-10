package com.mediassist.controller;

import com.mediassist.model.Appointment;
import com.mediassist.model.User;
import com.mediassist.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @PostMapping("/book")
    public ResponseEntity<Appointment> bookAppointment(
            @RequestBody Appointment appointment,
            Authentication auth) {
        
        appointment.setPatientId(auth.getName());
        Appointment saved = appointmentService.bookAppointment(appointment);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Map<String, Object>>> getPatientAppointments(
            @PathVariable String patientId,
            Authentication auth) {
        
        if (!auth.getName().equals(patientId)) {
            return ResponseEntity.notFound().build();
        }
        
        List<Map<String, Object>> appointments = appointmentService.getPatientAppointments(patientId);
        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Map<String, Object>>> getDoctorAppointments(
            @PathVariable String doctorId,
            Authentication auth) {
        
        if (!auth.getName().equals(doctorId)) {
            return ResponseEntity.notFound().build();
        }
        
        List<Map<String, Object>> appointments = appointmentService.getDoctorAppointments(doctorId);
        return ResponseEntity.ok(appointments);
    }

    @GetMapping("/doctors")
    public ResponseEntity<List<User>> getAvailableDoctors() {
        List<User> doctors = appointmentService.getAvailableDoctors();
        return ResponseEntity.ok(doctors);
    }

    @PutMapping("/{appointmentId}")
    public ResponseEntity<Appointment> updateAppointment(
            @PathVariable String appointmentId,
            @RequestBody Appointment appointment) {
        
        Appointment updated = appointmentService.updateAppointment(appointmentId, appointment);
        return ResponseEntity.ok(updated);
    }
}