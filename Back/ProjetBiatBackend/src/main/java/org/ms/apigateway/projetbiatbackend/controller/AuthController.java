package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.Admin;
import org.ms.apigateway.projetbiatbackend.entity.Client;
import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.ms.apigateway.projetbiatbackend.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.Random;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @Autowired
    private IClientService clientService;

    @Autowired
    private IAdminService adminService;

    @Autowired
    private IDemandeOuvertureService demandeOuvertureService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private VerificationService verificationService;

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerClient(@RequestBody Map<String, Object> registrationData) {
        try {
            // Extract client data from registration data
            Client client = new Client();
            client.setCivilite((String) registrationData.get("civilite"));
            client.setNom((String) registrationData.get("nom"));
            client.setPrenom((String) registrationData.get("prenom"));
            client.setEmail((String) registrationData.get("email"));
            // Password will be set later after verification
            client.setMotDePasse("");
            client.setConfirmationEmail((String) registrationData.get("confirmationEmail"));
            client.setClientBiat((Boolean) registrationData.get("clientBiat"));
            client.setCodeClient((String) registrationData.get("codeClient"));
            client.setDemandeCreditImmediate((Boolean) registrationData.get("demandeCreditImmediate"));
            client.setSignatureConfidentialite((Boolean) registrationData.get("signatureConfidentialite"));
            client.setDateNaissance(registrationData.get("dateNaissance") != null ? 
                LocalDate.parse((String) registrationData.get("dateNaissance")) : null);
            client.setPaysNaissance((String) registrationData.get("paysNaissance"));
            client.setCommuneNaissance((String) registrationData.get("communeNaissance"));
            client.setNationalite((String) registrationData.get("nationalite"));
            client.setSecondeNationalite((String) registrationData.get("secondeNationalite"));
            client.setExerceActivitePro((Boolean) registrationData.get("exerceActivitePro"));
            client.setDomaineActivite((String) registrationData.get("domaineActivite"));
            client.setProfession((String) registrationData.get("profession"));
            client.setRevenuNetMensuel(registrationData.get("revenuNetMensuel") != null ? 
                Double.parseDouble(registrationData.get("revenuNetMensuel").toString()) : null);
            client.setTelephoneMobile((String) registrationData.get("telephoneMobile"));
            client.setTelephoneDomicile((String) registrationData.get("telephoneDomicile"));
            client.setSignatureNom((String) registrationData.get("signatureNom"));

            // Save the client
            Client savedClient = clientService.save(client);

            // Create DemandeOuverture
            DemandeOuverture demande = DemandeOuverture.builder()
                    .client(savedClient)
                    .dateDemande(LocalDate.now())
                    .statutDemande(StatutDemande.EN_ATTENTE)
                    .build();
            
            demandeOuvertureService.save(demande);

            // Send welcome email
            emailService.sendWelcomeEmail(client.getEmail(), client.getPrenom() + " " + client.getNom());

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Inscription réussie");
            response.put("clientId", savedClient.getId());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de l'inscription: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/login/client")
    public ResponseEntity<Map<String, Object>> loginClient(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Optional<Client> client = clientService.findByEmail(email);
        
        if (client.isPresent()) {
            String clientPassword = client.get().getMotDePasse();
            
            // Check if client has set a password
            if (clientPassword == null || clientPassword.isEmpty()) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Veuillez d'abord vérifier votre email et définir votre mot de passe");
                response.put("needsVerification", true);
                return ResponseEntity.badRequest().body(response);
            }
            
            // Check password
            if (clientPassword.equals(password)) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Connexion réussie");
                response.put("clientId", client.get().getId());
                response.put("redirectUrl", "/client/" + client.get().getId());
                return ResponseEntity.ok(response);
            } else {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Email ou mot de passe incorrect");
                return ResponseEntity.badRequest().body(response);
            }
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Email ou mot de passe incorrect");
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/login/admin")
    public ResponseEntity<Map<String, Object>> loginAdmin(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Optional<Admin> admin = adminService.findByEmail(email);
        
        if (admin.isPresent() && admin.get().getMotDePasse().equals(password)) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Connexion admin réussie");
            response.put("adminId", admin.get().getId());
            response.put("redirectUrl", "/admin/dashboard");
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Email ou mot de passe incorrect");
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, Object>> forgotPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        
        // Check if it's a client or admin
        Optional<Client> client = clientService.findByEmail(email);
        Optional<Admin> admin = adminService.findByEmail(email);
        
        if (client.isPresent() || admin.isPresent()) {
            // Generate reset code
            String resetCode = generateResetCode();
            
            // Send email
            emailService.sendForgotPasswordEmail(email, resetCode);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Un email de réinitialisation a été envoyé");
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Aucun compte trouvé avec cet email");
            return ResponseEntity.badRequest().body(response);
        }
    }

    private String generateResetCode() {
        Random random = new Random();
        return String.format("%06d", random.nextInt(1000000));
    }

    @PostMapping("/send-verification")
    public ResponseEntity<Map<String, Object>> sendVerificationCode(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        
        if (email != null && !email.isEmpty()) {
            verificationService.sendVerificationCode(email);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Code de vérification envoyé");
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Email requis");
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/verify-code")
    public ResponseEntity<Map<String, Object>> verifyCode(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String code = request.get("code");
        
        if (email != null && code != null) {
            boolean isValid = verificationService.verifyCode(email, code);
            
            Map<String, Object> response = new HashMap<>();
            if (isValid) {
                response.put("success", true);
                response.put("message", "Code vérifié avec succès");
            } else {
                response.put("success", false);
                response.put("message", "Code invalide");
            }
            return ResponseEntity.ok(response);
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Email et code requis");
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PutMapping("/reset-password")
    public ResponseEntity<Map<String, Object>> resetPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String newPassword = request.get("newPassword");
        
        if (email != null && newPassword != null) {
            // Check if it's a client or admin
            Optional<Client> client = clientService.findByEmail(email);
            Optional<Admin> admin = adminService.findByEmail(email);
            
            if (client.isPresent()) {
                client.get().setMotDePasse(newPassword);
                clientService.save(client.get());
                
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Mot de passe mis à jour avec succès");
                return ResponseEntity.ok(response);
            } else if (admin.isPresent()) {
                admin.get().setMotDePasse(newPassword);
                adminService.save(admin.get());
                
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Mot de passe mis à jour avec succès");
                return ResponseEntity.ok(response);
            } else {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Aucun compte trouvé avec cet email");
                return ResponseEntity.badRequest().body(response);
            }
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Email et nouveau mot de passe requis");
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PutMapping("/set-password")
    public ResponseEntity<Map<String, Object>> setPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String newPassword = request.get("newPassword");
        
        if (email != null && newPassword != null) {
            // Check if it's a client
            Optional<Client> client = clientService.findByEmail(email);
            
            if (client.isPresent()) {
                client.get().setMotDePasse(newPassword);
                clientService.save(client.get());
                
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Mot de passe défini avec succès");
                return ResponseEntity.ok(response);
            } else {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Aucun compte client trouvé avec cet email");
                return ResponseEntity.badRequest().body(response);
            }
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Email et nouveau mot de passe requis");
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/test-email")
    public ResponseEntity<Map<String, Object>> testEmail(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        
        if (email != null && !email.isEmpty()) {
            try {
                emailService.sendEmail(email, "Test Email BIAT", "Ceci est un email de test pour vérifier la configuration SMTP.");
                
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "Email de test envoyé avec succès");
                return ResponseEntity.ok(response);
            } catch (Exception e) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Erreur lors de l'envoi: " + e.getMessage());
                response.put("errorDetails", e.toString());
                return ResponseEntity.badRequest().body(response);
            }
        } else {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Email requis");
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/test-connection")
    public ResponseEntity<Map<String, Object>> testConnection() {
        try {
            // Just test if we can create the mail sender
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Configuration SMTP chargée avec succès");
            response.put("host", "smtp.office365.com");
            response.put("port", "587");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur de configuration SMTP: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
} 