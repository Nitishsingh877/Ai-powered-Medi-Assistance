package com.mediassist.repository;

import com.mediassist.model.SymptomCheck;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SymptomCheckRepository extends MongoRepository<SymptomCheck, String> {
    List<SymptomCheck> findByUserIdOrderByCreatedAtDesc(String userId);
}