package org.ms.apigateway.projetbiatbackend.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class DemandeOuverture {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Client client;

    private LocalDate dateDemande;

    @Enumerated(EnumType.STRING)
    private ClientEnum.TypeCompte typeCompteDemande;

    @Enumerated(EnumType.STRING)
    private StatutDemande statutDemande;

    @OneToMany(mappedBy = "demandeOuverture", cascade = CascadeType.ALL)
    private List<Document> documentsJustificatifs;

    @OneToOne(cascade = CascadeType.ALL)
    private VersementInitial versementInitial;

    @ManyToOne
    private ProduitBancaire produitBancaireSelectionne;

    @ManyToOne
    private PackService packServiceSelectionne;

    @ManyToOne
    private CarteBancaire carteChoisie;

    @Enumerated(EnumType.STRING)
    private MoyenValidation moyenValidation;

    private LocalDate dateValidation;

    private Boolean signatureElectroniqueDemande;

}
