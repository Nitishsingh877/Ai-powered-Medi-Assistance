package com.mediassist.repository;

import com.mediassist.model.Appointment;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends MongoRepository<Appointment, String> {
    List<Appointment> findByPatientIdOrderByAppointmentDateTimeDesc(String patientId);
    List<Appointment> findByDoctorIdOrderByAppointmentDateTimeDesc(String doctorId);
    List<Appointment> findByDoctorIdAndAppointmentDateTimeBetween(String doctorId, LocalDateTime start, LocalDateTime end);
}