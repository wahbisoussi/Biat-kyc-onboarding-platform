package org.ms.apigateway.projetbiatbackend.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class VersementInitial {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double montant;

    private LocalDate dateVersement;

    @Enumerated(EnumType.STRING)
    private ModeVersement modeVersement;

    @OneToOne(mappedBy = "versementInitial")
    private DemandeOuverture demandeOuverture;

    public void setId(Long id) {
        this.id = id;
    }
}
