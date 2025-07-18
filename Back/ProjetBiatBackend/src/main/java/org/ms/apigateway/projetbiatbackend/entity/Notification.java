package org.ms.apigateway.projetbiatbackend.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TypeNotification typeNotification;

    @Lob
    private String contenuMessage;

    private LocalDateTime dateEnvoi;

    @Enumerated(EnumType.STRING)
    private StatutEnvoi statutEnvoi;

    @ManyToOne
    private Client client;

    @ManyToOne
    private DemandeOuverture demandeOuverture;
}
