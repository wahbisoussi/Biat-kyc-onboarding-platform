package org.ms.apigateway.projetbiatbackend.controller;

import net.sourceforge.tess4j.ITesseract;
import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;
import org.ms.apigateway.projetbiatbackend.entity.Document;
import org.ms.apigateway.projetbiatbackend.service.IDocumentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/documents-ocr")
@CrossOrigin(origins = "http://localhost:4200")
public class DocumentOcrExtensionController {
    @Autowired
    private IDocumentService documentService;

    // OCR endpoint for extracting ID from document image and updating the document
    @PostMapping("/extract-id/{documentId}")
    public ResponseEntity<Map<String, Object>> extractIdFromDocument(@PathVariable Long documentId) {
        Map<String, Object> response = new HashMap<>();
        try {
            Document document = documentService.findById(documentId)
                    .orElseThrow(() -> new RuntimeException("Document not found"));

            String cheminFichier = document.getCheminFichier();
            if (cheminFichier == null || cheminFichier.isEmpty()) {
                response.put("success", false);
                response.put("message", "No file path found for document");
                return ResponseEntity.badRequest().body(response);
            }

            // Assuming cheminFichier is relative to project root or a known upload dir
            File imageFile = new File(cheminFichier);
            if (!imageFile.exists()) {
                // Try with uploads/ prefix if not found
                imageFile = new File("uploads/" + cheminFichier);
                if (!imageFile.exists()) {
                    response.put("success", false);
                    response.put("message", "File not found: " + cheminFichier);
                    return ResponseEntity.badRequest().body(response);
                }
            }

            ITesseract tesseract = new Tesseract();
            // Optionally set language or datapath: tesseract.setDatapath("tessdata");
            String result = tesseract.doOCR(imageFile);

            // Simple regex for extracting a CIN/passport-like number (adjust as needed)
            String idNumber = extractIdNumber(result);

            // Save the extracted ID in the document entity (add field if needed)
            document.setNumeroIdentite(idNumber);
            documentService.update(documentId, document);

            response.put("success", true);
            response.put("idNumber", idNumber);
            response.put("text", result);
            return ResponseEntity.ok(response);
        } catch (TesseractException e) {
            response.put("success", false);
            response.put("message", "OCR error: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    // Utility: Extract CIN/passport from OCR text (adjust regex as needed)
    private String extractIdNumber(String text) {
        // Example: find a sequence of 6-12 digits (customize for your ID format)
        java.util.regex.Matcher matcher = java.util.regex.Pattern.compile("\\b\\d{6,12}\\b").matcher(text);
        if (matcher.find()) {
            return matcher.group();
        }
        return null;
    }
}
