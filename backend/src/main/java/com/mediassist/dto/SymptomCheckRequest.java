package com.mediassist.dto;

import jakarta.validation.constraints.NotBlank;

public class SymptomCheckRequest {
    @NotBlank
    private String symptoms;
    private Integer age;
    private String gender;
    private String medicalHistory;

    // Constructors
    public SymptomCheckRequest() {}

    // Getters and Setters
    public String getSymptoms() { return symptoms; }
    public void setSymptoms(String symptoms) { this.symptoms = symptoms; }

    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getMedicalHistory() { return medicalHistory; }
    public void setMedicalHistory(String medicalHistory) { this.medicalHistory = medicalHistory; }
}