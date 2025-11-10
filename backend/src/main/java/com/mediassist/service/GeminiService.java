package com.mediassist.service;

import com.mediassist.dto.SymptomCheckRequest;
import com.mediassist.dto.SymptomCheckResponse;
import com.mediassist.model.SymptomCheck;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;
import java.util.Arrays;
import java.util.List;

@Service
public class GeminiService {

    private final ChatClient chatClient;

    public GeminiService(ChatClient chatClient) {
        this.chatClient = chatClient;
    }

    public SymptomCheckResponse analyzeSymptoms(SymptomCheckRequest request) {
        try {
            String promptText = buildSymptomAnalysisPrompt(request);
            String aiResponse = chatClient.prompt()
                .user(promptText)
                .call()
                .content();
            return parseAIResponse(aiResponse);
        } catch (Exception e) {
            throw new RuntimeException("Error analyzing symptoms with Gemini AI", e);
        }
    }

    private String buildSymptomAnalysisPrompt(SymptomCheckRequest request) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("You are a medical AI assistant. Analyze the following symptoms and provide a structured response.\n\n");
        prompt.append("Patient Information:\n");
        prompt.append("Symptoms: ").append(request.getSymptoms()).append("\n");
        
        if (request.getAge() != null) {
            prompt.append("Age: ").append(request.getAge()).append("\n");
        }
        if (request.getGender() != null) {
            prompt.append("Gender: ").append(request.getGender()).append("\n");
        }
        if (request.getMedicalHistory() != null) {
            prompt.append("Medical History: ").append(request.getMedicalHistory()).append("\n");
        }

        prompt.append("\nPlease provide your analysis in the following format:\n");
        prompt.append("ANALYSIS: [Your detailed analysis of the symptoms]\n");
        prompt.append("CONDITIONS: [List 3-5 possible conditions separated by semicolons]\n");
        prompt.append("SEVERITY: [LOW/MODERATE/HIGH/EMERGENCY]\n");
        prompt.append("RECOMMENDATIONS: [Your recommendations for next steps]\n");
        prompt.append("URGENCY: [Description of urgency level]\n\n");
        prompt.append("Important: This is for informational purposes only and should not replace professional medical advice.");

        return prompt.toString();
    }

    private SymptomCheckResponse parseAIResponse(String aiResponse) {
        SymptomCheckResponse response = new SymptomCheckResponse();
        
        try {
            String[] lines = aiResponse.split("\n");
            
            for (String line : lines) {
                if (line.startsWith("ANALYSIS:")) {
                    response.setAnalysis(line.substring(9).trim());
                } else if (line.startsWith("CONDITIONS:")) {
                    String conditionsStr = line.substring(11).trim();
                    List<String> conditions = Arrays.asList(conditionsStr.split(";"));
                    response.setPossibleConditions(conditions);
                } else if (line.startsWith("SEVERITY:")) {
                    String severityStr = line.substring(9).trim();
                    try {
                        response.setSeverity(SymptomCheck.Severity.valueOf(severityStr));
                    } catch (IllegalArgumentException e) {
                        response.setSeverity(SymptomCheck.Severity.MODERATE);
                    }
                } else if (line.startsWith("RECOMMENDATIONS:")) {
                    response.setRecommendations(line.substring(16).trim());
                } else if (line.startsWith("URGENCY:")) {
                    response.setUrgencyLevel(line.substring(8).trim());
                }
            }
        } catch (Exception e) {
            // Fallback response if parsing fails
            response.setAnalysis("Unable to parse AI response properly. Please consult a healthcare professional.");
            response.setPossibleConditions(Arrays.asList("Consultation needed"));
            response.setSeverity(SymptomCheck.Severity.MODERATE);
            response.setRecommendations("Please consult with a healthcare professional for proper diagnosis.");
            response.setUrgencyLevel("Moderate - seek medical advice");
        }

        return response;
    }

    public String generateChatResponse(String message, String context) {
        try {
            String promptText = buildChatPrompt(message, context);
            return chatClient.prompt()
                .user(promptText)
                .call()
                .content();
        } catch (Exception e) {
            return "I'm sorry, I'm having trouble processing your request right now. Please try again later.";
        }
    }

    private String buildChatPrompt(String message, String context) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("You are a helpful medical AI assistant. Provide informative and supportive responses.\n");
        prompt.append("Always remind users that your advice is for informational purposes only and they should consult healthcare professionals for medical decisions.\n\n");
        
        if (context != null && !context.isEmpty()) {
            prompt.append("Context: ").append(context).append("\n\n");
        }
        
        prompt.append("User message: ").append(message).append("\n\n");
        prompt.append("Please provide a helpful, empathetic response:");

        return prompt.toString();
    }
}