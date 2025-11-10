package com.mediassist.dto;

import com.mediassist.model.SymptomCheck;
import java.util.List;

public class SymptomCheckResponse {
    private String id;
    private String analysis;
    private List<String> possibleConditions;
    private String recommendations;
    private SymptomCheck.Severity severity;
    private String urgencyLevel;

    public SymptomCheckResponse() {}

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getAnalysis() { return analysis; }
    public void setAnalysis(String analysis) { this.analysis = analysis; }

    public List<String> getPossibleConditions() { return possibleConditions; }
    public void setPossibleConditions(List<String> possibleConditions) { this.possibleConditions = possibleConditions; }

    public String getRecommendations() { return recommendations; }
    public void setRecommendations(String recommendations) { this.recommendations = recommendations; }

    public SymptomCheck.Severity getSeverity() { return severity; }
    public void setSeverity(SymptomCheck.Severity severity) { this.severity = severity; }

    public String getUrgencyLevel() { return urgencyLevel; }
    public void setUrgencyLevel(String urgencyLevel) { this.urgencyLevel = urgencyLevel; }
}