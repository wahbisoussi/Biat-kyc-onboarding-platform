package org.ms.apigateway.projetbiatbackend.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class Document {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TypeDocument typeDocument;

    private String cheminFichier;

    private LocalDate dateUpload;

    @JsonIgnore
    @ManyToOne
    private Client client;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "demande_ouverture_id")
    private DemandeOuverture demandeOuverture;

    public void setId(Long id) {
        this.id = id;
    }
}
