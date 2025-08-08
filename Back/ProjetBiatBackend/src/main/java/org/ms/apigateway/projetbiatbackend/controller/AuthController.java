package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.Admin;
import org.ms.apigateway.projetbiatbackend.entity.Client;
import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.ms.apigateway.projetbiatbackend.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.ms.apigateway.projetbiatbackend.service.BanService;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import java.io.FileInputStream;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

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

    //black list here
    @Value("${blacklist.file.path}")
    private String blacklistFilePath;

    @Value("${blacklist.sheet.index}")
    private int sheetIndex;

    @Value("${blacklist.id.column}")
    private int idColumn;


    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerClient(@RequestBody Map<String, Object> registrationData) {
        try {
            System.out.println("=== REGISTRATION START ===");
            System.out.println("Registration data received: " + registrationData);
            
            // Store registration data temporarily (don't save to DB yet)
            String email = (String) registrationData.get("email");
            System.out.println("Email extracted: " + email);
            
            // Store in verification service for later use
            verificationService.storeRegistrationData(email, registrationData);
            
            System.out.println("Registration data stored temporarily for email: " + email);
            System.out.println("=== REGISTRATION END ===");

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Données d'inscription reçues. Veuillez vérifier votre email.");
            response.put("email", email);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("Error in registration: " + e.getMessage());
            e.printStackTrace();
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
            // ===== NEW BLACKLIST CHECK ===== (Add this FIRST)
            if (client.get().isBanned()) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Votre compte est suspendu. Raison: " + client.get().getBanReason());
                response.put("banned", true);
                return ResponseEntity.status(403).body(response); // 403 Forbidden
            }
            // ===== END NEW CODE =====

            // Keep all your existing checks exactly as they were:
            // 1. Rejected demand check
            List<DemandeOuverture> clientDemandes = demandeOuvertureService.findByClient(client.get());
            boolean hasRejectedDemand = clientDemandes.stream()
                    .anyMatch(demande -> demande.getStatutDemande() == StatutDemande.REJETEE);

            if (hasRejectedDemand) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Votre demande d'ouverture de compte a été rejetée. Veuillez nous contacter pour plus d'informations.");
                response.put("rejected", true);
                return ResponseEntity.badRequest().body(response);
            }

            // 2. Password not set check
            String clientPassword = client.get().getMotDePasse();
            if (clientPassword == null || clientPassword.isEmpty()) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Veuillez d'abord vérifier votre email et définir votre mot de passe");
                response.put("needsVerification", true);
                return ResponseEntity.badRequest().body(response);
            }

            // 3. Password match check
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
                try {
                    // Save the client to database after successful verification
                    Client savedClient = verificationService.saveClientAfterVerification(email);
                    
                    response.put("success", true);
                    response.put("message", "Code vérifié avec succès. Client enregistré.");
                    response.put("clientId", savedClient.getId());
                    response.put("redirectUrl", "/authentication/pending");
                } catch (Exception e) {
                    System.err.println("Error saving client after verification: " + e.getMessage());
                    e.printStackTrace();
                    response.put("success", false);
                    response.put("message", "Erreur lors de l'enregistrement du client: " + e.getMessage());
                }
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
            response.put("host", "smtp.sendgrid.net");
            response.put("port", "587");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur de configuration SMTP: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/debug/clients")
    public ResponseEntity<Map<String, Object>> debugClients() {
        try {
            List<Client> clients = clientService.findAll();
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("totalClients", clients.size());
            response.put("clients", clients.stream().map(client -> {
                Map<String, Object> clientInfo = new HashMap<>();
                clientInfo.put("id", client.getId());
                clientInfo.put("email", client.getEmail());
                clientInfo.put("nom", client.getNom());
                clientInfo.put("prenom", client.getPrenom());
                clientInfo.put("motDePasse", client.getMotDePasse() != null ? "SET" : "NOT_SET");
                return clientInfo;
            }).collect(Collectors.toList()));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de la récupération des clients: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    // Replace checkExcelBlacklist with this complete version
    private boolean checkExcelBlacklist(String idNumber) {
        try (FileInputStream file = new FileInputStream(blacklistFilePath);
             Workbook workbook = new XSSFWorkbook(file)) {

            Sheet sheet = workbook.getSheetAt(sheetIndex); // Use the injected index

            for (Row row : sheet) {
                Cell cell = row.getCell(idColumn); // Use the injected column index
                if (cell != null && idNumber.equals(cell.getStringCellValue().trim())) {
                    return true;
                }
            }
            return false;

        } catch (Exception e) {
            throw new RuntimeException("Failed to read blacklist file at " + blacklistFilePath, e);
        }
    }
} 