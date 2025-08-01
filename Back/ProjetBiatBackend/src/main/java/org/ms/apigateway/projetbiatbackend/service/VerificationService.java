package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Client;
import org.ms.apigateway.projetbiatbackend.entity.DemandeOuverture;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.ms.apigateway.projetbiatbackend.entity.ClientEnum;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;
import java.util.List;
import java.util.Collections;
import java.util.Set;
import java.util.HashSet;

@Service
public class VerificationService {
    
    private final Map<String, String> verificationCodes = new HashMap<>(); // email -> code
    private final Map<String, Map<String, Object>> registrationData = new HashMap<>(); // email -> registration data
    private final EmailService emailService;
    private final IClientService clientService;
    private final IDemandeOuvertureService demandeOuvertureService;
    
    @Autowired
    public VerificationService(EmailService emailService, IClientService clientService, IDemandeOuvertureService demandeOuvertureService) {
        this.emailService = emailService;
        this.clientService = clientService;
        this.demandeOuvertureService = demandeOuvertureService;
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
    
    public void storeRegistrationData(String email, Map<String, Object> data) {
        System.out.println("Storing registration data for email: " + email);
        System.out.println("Registration data: " + data);
        registrationData.put(email, data);
        System.out.println("Current stored emails: " + registrationData.keySet());
    }
    
    public Map<String, Object> getRegistrationData(String email) {
        return registrationData.get(email);
    }
    
    public Client saveClientAfterVerification(String email) {
        System.out.println("Looking for registration data for email: " + email);
        System.out.println("Available stored emails: " + registrationData.keySet());
        
        Map<String, Object> data = registrationData.get(email);
        if (data == null) {
            System.err.println("No registration data found for email: " + email);
            System.err.println("Available emails in storage: " + registrationData.keySet());
            
            // Fallback: check if client already exists in database
            var existingClient = clientService.findByEmail(email);
            if (existingClient.isPresent()) {
                System.out.println("Client already exists in database, returning existing client");
                return existingClient.get();
            }
            
            // Create a minimal client with just email if no data found
            System.out.println("Creating minimal client for email: " + email);
            Client client = new Client();
            client.setEmail(email);
            client.setNom(""); // Default empty
            client.setPrenom(""); // Default empty
            client.setMotDePasse(generateRandomPassword()); // Generate random password
            client.setCivilite(""); // Default empty
            client.setConfirmationEmail(email);
            client.setClientBiat(false);
            client.setCodeClient(null);
            client.setDemandeCreditImmediate(false);
            client.setSignatureConfidentialite(false);
            client.setDateNaissance(null);
            client.setPaysNaissance(null);
            client.setCommuneNaissance(null);
            client.setNationalite(null);
            client.setSecondeNationalite(null);
            client.setExerceActivitePro(false);
            client.setDomaineActivite(null);
            client.setProfession(null);
            client.setRevenuNetMensuel(null);
            client.setTelephoneMobile(null);
            client.setTelephoneDomicile(null);
            client.setSignatureNom(null);
            client.setSituationFamiliale(null);
            client.setTypeCompteSouhaite(null);
            client.setStatutLogement(null);
            client.setEligibiliteCartes(null);
            client.setMethodesAlimentationCompte(null);
            client.setServicesSouhaites(null);
            
            Client savedClient = clientService.save(client);
            
            // Create DemandeOuverture
            DemandeOuverture demande = DemandeOuverture.builder()
                    .client(savedClient)
                    .dateDemande(LocalDate.now())
                    .statutDemande(StatutDemande.EN_ATTENTE)
                    .build();
            
            demandeOuvertureService.save(demande);
            
            // Send welcome email with password
            emailService.sendWelcomeEmail(client.getEmail(), client.getPrenom() + " " + client.getNom(), client.getMotDePasse());
            
            return savedClient;
        }
        
        // Create and save the client with safe defaults
        Client client = new Client();
        client.setCivilite(getStringValue(data, "civilite"));
        client.setNom(getStringValue(data, "nom"));
        client.setPrenom(getStringValue(data, "prenom"));
        client.setEmail(getStringValue(data, "email"));
        client.setMotDePasse(generateRandomPassword()); // Generate random password
        client.setConfirmationEmail(getStringValue(data, "confirmationEmail"));
        client.setClientBiat(getBooleanValue(data, "clientBiat"));
        client.setCodeClient(getStringValue(data, "codeClient"));
        client.setDemandeCreditImmediate(getBooleanValue(data, "demandeCreditImmediate"));
        client.setSignatureConfidentialite(getBooleanValue(data, "signatureConfidentialite"));
        client.setDateNaissance(getDateValue(data, "dateNaissance"));
        client.setPaysNaissance(getStringValue(data, "paysNaissance"));
        client.setCommuneNaissance(getStringValue(data, "communeNaissance"));
        client.setNationalite(getStringValue(data, "nationalite"));
        client.setSecondeNationalite(getStringValue(data, "secondeNationalite"));
        client.setExerceActivitePro(getBooleanValue(data, "exerceActivitePro"));
        client.setDomaineActivite(getStringValue(data, "domaineActivite"));
        client.setProfession(getStringValue(data, "profession"));
        client.setRevenuNetMensuel(getDoubleValue(data, "revenuNetMensuel"));
        client.setTelephoneMobile(getStringValue(data, "telephoneMobile"));
        client.setTelephoneDomicile(getStringValue(data, "telephoneDomicile"));
        client.setSignatureNom(getStringValue(data, "signatureNom"));
        client.setSituationFamiliale(getEnumValue(data, "situationFamiliale", ClientEnum.SituationFamiliale.class));
        client.setTypeCompteSouhaite(getEnumValue(data, "typeCompteSouhaite", ClientEnum.TypeCompte.class));
        client.setStatutLogement(getEnumValue(data, "statutLogement", ClientEnum.StatutLogement.class));
        client.setEligibiliteCartes(getEnumSetValue(data, "eligibiliteCartes", ClientEnum.TypeCarte.class));
        client.setMethodesAlimentationCompte(getEnumSetValue(data, "methodesAlimentationCompte", ClientEnum.ModeAlimentationCompte.class));
        client.setServicesSouhaites(getEnumSetValue(data, "servicesSouhaites", ClientEnum.ServiceSouhaite.class));
        
        // Handle nested adresse data if present
        Object adresseData = data.get("adresse");
        if (adresseData instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> adresseMap = (Map<String, Object>) adresseData;
            // You can create an Adresse entity here if needed
            // For now, we'll just log it
            System.out.println("Address data received: " + adresseMap);
        }
        
        // Handle nested versementInitial data if present
        Object versementData = data.get("versementInitial");
        if (versementData instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> versementMap = (Map<String, Object>) versementData;
            System.out.println("Versement initial data received: " + versementMap);
            // You can extract montant and modeVersement here if needed
        }
        
        Client savedClient = clientService.save(client);
        
        // Create DemandeOuverture
        DemandeOuverture demande = DemandeOuverture.builder()
                .client(savedClient)
                .dateDemande(LocalDate.now())
                .statutDemande(StatutDemande.EN_ATTENTE)
                .build();
        
        demandeOuvertureService.save(demande);
        
                    // Send welcome email with password
            emailService.sendWelcomeEmail(client.getEmail(), client.getPrenom() + " " + client.getNom(), client.getMotDePasse());
        
        // Clean up registration data
        registrationData.remove(email);
        
        return savedClient;
    }
    
    private String getStringValue(Map<String, Object> data, String key) {
        Object value = data.get(key);
        return value != null ? value.toString() : null;
    }
    
    private Boolean getBooleanValue(Map<String, Object> data, String key) {
        Object value = data.get(key);
        if (value == null) return false;
        if (value instanceof Boolean) return (Boolean) value;
        if (value instanceof String) return Boolean.parseBoolean((String) value);
        return false;
    }
    
    private LocalDate getDateValue(Map<String, Object> data, String key) {
        Object value = data.get(key);
        if (value == null) return null;
        if (value instanceof LocalDate) return (LocalDate) value;
        if (value instanceof String) {
            try {
                return LocalDate.parse((String) value);
            } catch (Exception e) {
                return null;
            }
        }
        return null;
    }
    
    private Double getDoubleValue(Map<String, Object> data, String key) {
        Object value = data.get(key);
        if (value == null) return null;
        if (value instanceof Double) return (Double) value;
        if (value instanceof Number) return ((Number) value).doubleValue();
        if (value instanceof String) {
            try {
                return Double.parseDouble((String) value);
            } catch (Exception e) {
                return null;
            }
        }
        return null;
    }

    private List<String> getStringListValue(Map<String, Object> data, String key) {
        Object value = data.get(key);
        if (value == null) return Collections.emptyList();
        if (value instanceof List) {
            return (List<String>) value;
        }
        if (value instanceof String) {
            return Collections.singletonList((String) value);
        }
        return Collections.emptyList();
    }
    
    private <T extends Enum<T>> T getEnumValue(Map<String, Object> data, String key, Class<T> enumClass) {
        Object value = data.get(key);
        if (value == null) return null;
        if (value instanceof String) {
            try {
                return Enum.valueOf(enumClass, (String) value);
            } catch (IllegalArgumentException e) {
                return null;
            }
        }
        return null;
    }
    
    private <T extends Enum<T>> Set<T> getEnumSetValue(Map<String, Object> data, String key, Class<T> enumClass) {
        Object value = data.get(key);
        if (value == null) return Collections.emptySet();
        if (value instanceof List) {
            Set<T> result = new HashSet<>();
            for (Object item : (List<?>) value) {
                if (item instanceof String) {
                    try {
                        result.add(Enum.valueOf(enumClass, (String) item));
                    } catch (IllegalArgumentException e) {
                        // Skip invalid enum values
                    }
                }
            }
            return result;
        }
        return Collections.emptySet();
    }
    
    private String generateRandomPassword() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        StringBuilder sb = new StringBuilder();
        Random random = new Random();
        for (int i = 0; i < 8; i++) {
            sb.append(chars.charAt(random.nextInt(chars.length())));
        }
        return sb.toString();
    }
} 