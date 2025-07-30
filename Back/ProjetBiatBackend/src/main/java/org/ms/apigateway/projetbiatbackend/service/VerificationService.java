package org.ms.apigateway.projetbiatbackend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@Service
public class VerificationService {
    
    private final Map<String, String> verificationCodes = new HashMap<>(); // email -> code
    private final EmailService emailService;
    
    @Autowired
    public VerificationService(EmailService emailService) {
        this.emailService = emailService;
    }
    
    public String generateVerificationCode() {
        Random random = new Random();
        return String.format("%06d", random.nextInt(1000000));
    }
    
    public void sendVerificationCode(String email) {
        String code = generateVerificationCode();
        verificationCodes.put(email, code);
        
        String subject = "Code de vérification BIAT";
        String message = "Votre code de vérification est: " + code + "\n\n" +
                        "Ce code expirera dans 10 minutes.";
        
        emailService.sendEmail(email, subject, message);
    }
    
    public boolean verifyCode(String email, String code) {
        String storedCode = verificationCodes.get(email);
        if (storedCode != null && storedCode.equals(code)) {
            verificationCodes.remove(email); // Remove after successful verification
            return true;
        }
        return false;
    }
    
    public boolean hasVerificationCode(String email) {
        return verificationCodes.containsKey(email);
    }
} 