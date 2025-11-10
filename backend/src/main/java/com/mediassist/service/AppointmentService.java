package com.mediassist.service;

import com.mediassist.model.Appointment;
import com.mediassist.model.User;
import com.mediassist.repository.AppointmentRepository;
import com.mediassist.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private UserRepository userRepository;

    public Appointment bookAppointment(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    public List<Map<String, Object>> getPatientAppointments(String patientId) {
        List<Appointment> appointments = appointmentRepository.findByPatientIdOrderByAppointmentDateTimeDesc(patientId);
        return appointments.stream().map(this::enrichAppointmentWithDoctorInfo).collect(Collectors.toList());
    }

    public List<Map<String, Object>> getDoctorAppointments(String doctorId) {
        List<Appointment> appointments = appointmentRepository.findByDoctorIdOrderByAppointmentDateTimeDesc(doctorId);
        return appointments.stream().map(this::enrichAppointmentWithPatientInfo).collect(Collectors.toList());
    }

    public List<User> getAvailableDoctors() {
        return userRepository.findAll().stream()
            .filter(user -> user.getRoles().contains(User.Role.DOCTOR))
            .collect(Collectors.toList());
    }

    public Appointment updateAppointment(String appointmentId, Appointment updatedAppointment) {
        Appointment existing = appointmentRepository.findById(appointmentId)
            .orElseThrow(() -> new RuntimeException("Appointment not found"));
        
        existing.setStatus(updatedAppointment.getStatus());
        existing.setNotes(updatedAppointment.getNotes());
        existing.setPrescription(updatedAppointment.getPrescription());
        existing.setTreatment(updatedAppointment.getTreatment());
        
        return appointmentRepository.save(existing);
    }

    private Map<String, Object> enrichAppointmentWithDoctorInfo(Appointment appointment) {
        User doctor = userRepository.findById(appointment.getDoctorId()).orElse(null);
        return Map.of(
            "appointment", appointment,
            "doctorName", doctor != null ? doctor.getName() : "Unknown",
            "doctorSpecialization", doctor != null ? doctor.getSpecialization() : ""
        );
    }

    private Map<String, Object> enrichAppointmentWithPatientInfo(Appointment appointment) {
        User patient = userRepository.findById(appointment.getPatientId()).orElse(null);
        return Map.of(
            "appointment", appointment,
            "patientName", patient != null ? patient.getName() : "Unknown",
            "patientAge", patient != null ? patient.getAge() : 0
        );
    }
}