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

    private String numeroIdentite; // CIN or passport number extracted by OCR

    public void setId(Long id) {
        this.id = id;
    }

    // Expose client name fields in JSON
    public String getClientNom() {
        return client != null ? client.getNom() : null;
    }

    public String getClientPrenom() {
        return client != null ? client.getPrenom() : null;
    }

    public String getNumeroIdentite() {
        return numeroIdentite;
    }

    public void setNumeroIdentite(String numeroIdentite) {
        this.numeroIdentite = numeroIdentite;
    }
}
