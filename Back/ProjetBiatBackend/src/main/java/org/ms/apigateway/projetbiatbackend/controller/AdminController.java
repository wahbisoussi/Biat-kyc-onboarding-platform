package org.ms.apigateway.projetbiatbackend.controller;

import org.ms.apigateway.projetbiatbackend.entity.Admin;
import org.ms.apigateway.projetbiatbackend.entity.Document;
import org.ms.apigateway.projetbiatbackend.entity.DemandePret;
import org.ms.apigateway.projetbiatbackend.entity.StatutDemande;
import org.ms.apigateway.projetbiatbackend.service.IAdminService;
import org.ms.apigateway.projetbiatbackend.service.IDocumentService;
import org.ms.apigateway.projetbiatbackend.service.IDemandePretService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import java.io.FileInputStream;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admins")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminController {

    @Autowired
    private IAdminService adminService;

    @Autowired
    private IDocumentService documentService;

    @Autowired
    private IDemandePretService demandePretService;

    @Value("${blacklist.file.path}")
    private String blacklistFilePath;

    @GetMapping
    public List<Admin> getAllAdmins() {
        return adminService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Admin> getAdminById(@PathVariable Long id) {
        return adminService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Admin createAdmin(@RequestBody Admin admin) {
        return adminService.save(admin);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Admin> updateAdmin(@PathVariable Long id, @RequestBody Admin admin) {
        try {
            Admin updated = adminService.update(id, admin);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAdmin(@PathVariable Long id) {
        adminService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/dashboard/pending-requests")
    public ResponseEntity<List<Map<String, Object>>> getPendingRequests() {
        List<Map<String, Object>> pendingRequests = adminService.getPendingRequests();
        return ResponseEntity.ok(pendingRequests);
    }

    @PostMapping("/dashboard/approve-request/{requestId}")
    public ResponseEntity<Map<String, Object>> approveRequest(@PathVariable Long requestId) {
        try {
            adminService.approveRequest(requestId);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Demande approuvée avec succès");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de l'approbation: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/dashboard/reject-request/{requestId}")
    public ResponseEntity<Map<String, Object>> rejectRequest(@PathVariable Long requestId) {
        try {
            adminService.rejectRequest(requestId);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Demande rejetée avec succès");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors du rejet: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    // Document review endpoints
    @GetMapping("/dashboard/pending-documents")
    public ResponseEntity<List<Document>> getPendingDocuments() {
        List<Document> pendingDocuments = documentService.findAll();
        return ResponseEntity.ok(pendingDocuments);
    }

    @GetMapping("/dashboard/document/{documentId}")
    public ResponseEntity<Map<String, Object>> getDocument(@PathVariable Long documentId) {
        try {
            Document document = documentService.findById(documentId)
                    .orElseThrow(() -> new RuntimeException("Document non trouvé"));
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("document", document);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de la récupération du document: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/dashboard/approve-document/{documentId}")
    public ResponseEntity<Map<String, Object>> approveDocument(@PathVariable Long documentId) {
        try {
            Document approvedDocument = documentService.approveDocument(documentId);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Document approuvé avec succès");
            response.put("document", approvedDocument);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de l'approbation du document: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/dashboard/reject-document/{documentId}")
    public ResponseEntity<Map<String, Object>> rejectDocument(@PathVariable Long documentId) {
        try {
            Document rejectedDocument = documentService.rejectDocument(documentId);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Document rejeté avec succès");
            response.put("document", rejectedDocument);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors du rejet du document: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/dashboard/pending-loans")
    public ResponseEntity<List<DemandePret>> getPendingLoans() {
        List<DemandePret> pendingLoans = demandePretService.findByStatutDemandeWithClient(
                StatutDemande.EN_ATTENTE);

        // Add debug logging
        System.out.println("Pending loans fetched: " + pendingLoans.size());
        return ResponseEntity.ok(pendingLoans);
    }

    @PostMapping("/dashboard/approve-loan/{loanId}")
    public ResponseEntity<Map<String, Object>> approveLoan(
            @PathVariable Long loanId,
            @RequestBody Map<String, Object> approvalData) {
        try {
            // Get the first admin from database instead of requiring adminId
            List<Admin> admins = adminService.findAll();
            if (admins.isEmpty()) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Aucun administrateur trouvé");
                return ResponseEntity.badRequest().body(response);
            }
            
            Admin admin = admins.get(0); // Use first admin
            String commentaire = (String) approvalData.get("commentaire");
            
            DemandePret approvedLoan = demandePretService.approveRequest(loanId, admin.getId(), commentaire);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Prêt approuvé avec succès");
            response.put("loan", approvedLoan);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de l'approbation du prêt: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/dashboard/reject-loan/{loanId}")
    public ResponseEntity<Map<String, Object>> rejectLoan(
            @PathVariable Long loanId,
            @RequestBody Map<String, Object> rejectionData) {
        try {
            // Get the first admin from database instead of requiring adminId
            List<Admin> admins = adminService.findAll();
            if (admins.isEmpty()) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Aucun administrateur trouvé");
                return ResponseEntity.badRequest().body(response);
            }
            
            Admin admin = admins.get(0); // Use first admin
            String commentaire = (String) rejectionData.get("commentaire");
            
            DemandePret rejectedLoan = demandePretService.rejectRequest(loanId, admin.getId(), commentaire);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Prêt rejeté");
            response.put("loan", rejectedLoan);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors du rejet du prêt: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    //blacklist section

    @PostMapping("/check-blacklist")
    public ResponseEntity<Map<String, Object>> checkBlacklist(
            @RequestBody Map<String, String> request
    ) {
        String idNumber = request.get("idNumber");
        boolean isBlacklisted = false;
        String reason = "";

        try (FileInputStream file = new FileInputStream(blacklistFilePath);
             Workbook workbook = new XSSFWorkbook(file)) {

            Sheet sheet = workbook.getSheetAt(0);

            for (Row row : sheet) {
                Cell idCell = row.getCell(0); // ID column
                if (idCell != null && idNumber.equals(idCell.getStringCellValue().trim())) {
                    isBlacklisted = true;
                    Cell reasonCell = row.getCell(1); // Reason column
                    reason = reasonCell != null ? reasonCell.getStringCellValue() : "Non spécifié";
                    break;
                }
            }

            Map<String, Object> response = new HashMap<>();
            response.put("isBlacklisted", isBlacklisted);
            response.put("message", isBlacklisted
                    ? "Raison: " + reason
                    : "Numéro valide");

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Erreur de lecture du fichier blacklist");
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
}
