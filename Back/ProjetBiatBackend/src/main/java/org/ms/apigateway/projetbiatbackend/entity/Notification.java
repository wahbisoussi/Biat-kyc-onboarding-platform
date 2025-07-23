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
    private DemandeOuverture demandeOuverture;

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;

    @Enumerated(EnumType.STRING)
    private TypeNotification type;

    @Enumerated(EnumType.STRING)
    private StatutEnvoi statut;

    public void setId(Long id) {
        this.id = id;
    }
}
