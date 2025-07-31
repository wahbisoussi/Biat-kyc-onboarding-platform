package org.ms.apigateway.projetbiatbackend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendEmail(String to, String subject, String text) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("wahbi.soussi@gmail.com"); // Use your SendGrid account email
        message.setTo(to);
        message.setSubject(subject);
        message.setText(text);
        mailSender.send(message);
    }

    public void sendForgotPasswordEmail(String to, String resetCode) {
        String subject = "Réinitialisation de mot de passe - BIAT";
        String text = "Votre code de réinitialisation est: " + resetCode + "\n\n" +
                     "Ce code expirera dans 10 minutes.\n\n" +
                     "Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.";
        sendEmail(to, subject, text);
    }

    public void sendWelcomeEmail(String to, String clientName, String password) {
        String subject = "Bienvenue chez BIAT - Compte créé avec succès";
        String text = "Bonjour " + clientName + ",\n\n" +
                     "Votre demande d'ouverture de compte a été reçue et est en cours de traitement.\n\n" +
                     "Vos informations de connexion temporaires :\n" +
                     "Email : " + to + "\n" +
                     "Mot de passe temporaire : " + password + "\n\n" +
                     "Vous pouvez vous connecter avec ces informations en attendant le traitement de votre dossier.\n\n" +
                     "Cordialement,\nL'équipe BIAT";
        sendEmail(to, subject, text);
    }
} 