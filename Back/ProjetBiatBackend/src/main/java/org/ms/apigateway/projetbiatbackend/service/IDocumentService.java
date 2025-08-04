package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Document;
import java.util.List;
import java.util.Optional;

public interface IDocumentService {
    List<Document> findAll();
    Optional<Document> findById(Long id);
    Document save(Document document);
    Document update(Long id, Document document);
    void deleteById(Long id);
    Document approveDocument(Long documentId);
    Document rejectDocument(Long documentId);
}
