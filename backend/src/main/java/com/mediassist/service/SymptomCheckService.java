package com.mediassist.service;

import com.mediassist.dto.SymptomCheckRequest;
import com.mediassist.dto.SymptomCheckResponse;
import com.mediassist.model.SymptomCheck;
import com.mediassist.repository.SymptomCheckRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SymptomCheckService {

    @Autowired
    private SymptomCheckRepository symptomCheckRepository;

    @Autowired
    private GeminiService geminiService;

    public SymptomCheckResponse checkSymptoms(SymptomCheckRequest request, String userId) {
        SymptomCheckResponse response = geminiService.analyzeSymptoms(request);

        if (userId != null) {
            SymptomCheck symptomCheck = new SymptomCheck();
            symptomCheck.setUserId(userId);
            symptomCheck.setSymptoms(request.getSymptoms());
            symptomCheck.setAiAnalysis(response.getAnalysis());
            symptomCheck.setPossibleConditions(response.getPossibleConditions());
            symptomCheck.setRecommendations(response.getRecommendations());
            symptomCheck.setUrgencyLevel(response.getUrgencyLevel());
            symptomCheck.setSeverity(response.getSeverity());

            SymptomCheck saved = symptomCheckRepository.save(symptomCheck);
            response.setId(saved.getId());
        }

        return response;
    }

    public List<SymptomCheck> getUserSymptomHistory(String userId) {
        return symptomCheckRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public SymptomCheck getSymptomCheckById(String id) {
        return symptomCheckRepository.findById(id).orElse(null);
    }
}