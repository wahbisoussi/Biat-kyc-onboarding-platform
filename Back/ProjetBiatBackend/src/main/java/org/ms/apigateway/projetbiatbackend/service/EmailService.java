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

    public void sendApprovalEmail(String to, String nom, String prenom) {
        String subject = "Demande d'ouverture de compte approuvée - BIAT";
        String text = "Bonjour " + prenom + " " + nom + ",\n\n" +
                     "Nous avons le plaisir de vous informer que votre demande d'ouverture de compte a été approuvée.\n\n" +
                     "Votre compte est maintenant actif et vous pouvez commencer à l'utiliser.\n\n" +
                     "Pour toute question, n'hésitez pas à nous contacter.\n\n" +
                     "Cordialement,\nL'équipe BIAT";
        sendEmail(to, subject, text);
    }

    public void sendRejectionEmail(String to, String nom, String prenom) {
        String subject = "Demande d'ouverture de compte - BIAT";
        String text = "Bonjour " + prenom + " " + nom + ",\n\n" +
                     "Nous regrettons de vous informer que votre demande d'ouverture de compte n'a pas pu être acceptée.\n\n" +
                     "Cette décision peut être due à plusieurs facteurs liés aux critères d'éligibilité de notre établissement.\n\n" +
                     "Pour plus d'informations ou pour discuter de votre situation, nous vous invitons à nous contacter directement.\n\n" +
                     "Nous vous remercions de l'intérêt que vous portez à BIAT.\n\n" +
                     "Cordialement,\nL'équipe BIAT";
        sendEmail(to, subject, text);
    }
} 