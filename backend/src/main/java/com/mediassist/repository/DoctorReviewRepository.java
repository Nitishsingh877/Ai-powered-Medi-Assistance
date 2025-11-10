package com.mediassist.repository;

import com.mediassist.model.DoctorReview;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import java.util.List;

public interface DoctorReviewRepository extends MongoRepository<DoctorReview, String> {
    List<DoctorReview> findByDoctorIdOrderByCreatedAtDesc(String doctorId);
    boolean existsByAppointmentId(String appointmentId);
    
    @Query("{ 'doctorId': ?0 }")
    List<DoctorReview> findByDoctorId(String doctorId);
}