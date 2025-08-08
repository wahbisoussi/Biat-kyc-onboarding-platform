package org.ms.apigateway.projetbiatbackend.service;

import lombok.RequiredArgsConstructor;
import org.ms.apigateway.projetbiatbackend.entity.Client;
import org.ms.apigateway.projetbiatbackend.repository.ClientRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class BanService {
    private final ClientRepository clientRepository;

    public void banClient(Long clientId, String reason) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        client.setBanned(true);
        client.setBanReason(reason);
        client.setBanDate(LocalDateTime.now());
        clientRepository.save(client);
    }
}