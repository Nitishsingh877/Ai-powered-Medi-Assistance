package com.mediassist.controller;

import com.mediassist.model.ChatMessage;
import com.mediassist.model.Notification;
import com.mediassist.repository.NotificationRepository;
import com.mediassist.repository.AppointmentRepository;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.beans.factory.annotation.Autowired;

@Controller
public class ChatMessageController {

    private final SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    private NotificationRepository notificationRepository;
    
    @Autowired
    private AppointmentRepository appointmentRepository;

    public ChatMessageController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/chat.sendMessage")
    public void sendMessage(@Payload ChatMessage chatMessage) {
        chatMessage.setTimestamp(java.time.LocalDateTime.now());
        
        // Create notification for the other party
        appointmentRepository.findById(chatMessage.getAppointmentId()).ifPresent(appointment -> {
            String receiverId = chatMessage.getSenderId().equals(appointment.getPatientId()) 
                ? appointment.getDoctorId() : appointment.getPatientId();
            
            Notification notification = new Notification();
            notification.setUserId(receiverId);
            notification.setTitle("New Chat Message");
            notification.setMessage(chatMessage.getSenderName() + ": " + chatMessage.getMessage());
            notification.setType("CHAT");
            notification.setRelatedId(chatMessage.getAppointmentId());
            notificationRepository.save(notification);
        });
        
        // Send message to appointment-specific topic
        messagingTemplate.convertAndSend(
            "/topic/appointment/" + chatMessage.getAppointmentId(), 
            chatMessage
        );
    }

    @MessageMapping("/chat.addUser")
    public void addUser(@Payload ChatMessage chatMessage) {
        chatMessage.setType(ChatMessage.MessageType.JOIN);
        chatMessage.setTimestamp(java.time.LocalDateTime.now());
        messagingTemplate.convertAndSend(
            "/topic/appointment/" + chatMessage.getAppointmentId(), 
            chatMessage
        );
    }
}