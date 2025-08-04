package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Document;
import org.ms.apigateway.projetbiatbackend.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DocumentServiceImpl implements IDocumentService {

    @Autowired
    private DocumentRepository repository;

    @Override
    public List<Document> findAll() {
        return repository.findAll();
    }

    @Override
    public Optional<Document> findById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Document save(Document document) {
        return repository.save(document);
    }

    @Override
    public Document update(Long id, Document document) {
        return repository.findById(id)
                .map(existing -> {
                    document.setId(id);
                    return repository.save(document);
                })
                .orElseThrow(() -> new RuntimeException("Document non trouvé"));
    }

    @Override
    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    @Override
    public Document approveDocument(Long documentId) {
        Document document = repository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document non trouvé"));
        
        // Delete the document from database after approval
        repository.deleteById(documentId);
        
        return document;
    }

    @Override
    public Document rejectDocument(Long documentId) {
        Document document = repository.findById(documentId)
                .orElseThrow(() -> new RuntimeException("Document non trouvé"));
        
        // Delete the document from database after rejection
        repository.deleteById(documentId);
        
        return document;
    }
}
