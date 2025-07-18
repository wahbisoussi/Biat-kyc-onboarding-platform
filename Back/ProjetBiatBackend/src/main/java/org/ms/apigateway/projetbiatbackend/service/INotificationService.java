package org.ms.apigateway.projetbiatbackend.service;

import org.ms.apigateway.projetbiatbackend.entity.Notification;
import java.util.List;
import java.util.Optional;

public interface INotificationService {
    List<Notification> findAll();
    Optional<Notification> findById(Long id);
    Notification save(Notification notification);
    Notification update(Long id, Notification notification);
    void deleteById(Long id);
}
