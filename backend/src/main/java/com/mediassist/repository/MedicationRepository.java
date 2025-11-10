package com.mediassist.repository;

import com.mediassist.model.Medication;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MedicationRepository extends MongoRepository<Medication, String> {
    List<Medication> findByUserIdAndActiveTrue(String userId);
    List<Medication> findByUserId(String userId);
}