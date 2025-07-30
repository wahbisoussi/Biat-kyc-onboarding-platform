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


    private LocalDate dateDemande;

    @Enumerated(EnumType.STRING)
    private ClientEnum.TypeCompte typeCompteDemande;

    @Enumerated(EnumType.STRING)
    private StatutDemande statutDemande;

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

    //links
    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;

    @ManyToOne
    @JoinColumn(name = "admin_id")
    private Admin admin;

    @OneToMany(mappedBy = "demandeOuverture", cascade = CascadeType.ALL)
    private List<Document> documents;

    @ManyToMany
    @JoinTable(
            name = "demande_produit",
            joinColumns = @JoinColumn(name = "demande_id"),
            inverseJoinColumns = @JoinColumn(name = "produit_id")
    )
    private List<ProduitBancaire> produitsAssocies;

    public void setId(Long id) {
        this.id = id;
    }

    // Explicit getters and setters for Lombok compatibility
    public Long getId() { return id; }
    public LocalDate getDateDemande() { return dateDemande; }
    public StatutDemande getStatutDemande() { return statutDemande; }
    public Client getClient() { return client; }
    
    public void setDateDemande(LocalDate dateDemande) { this.dateDemande = dateDemande; }
    public void setStatutDemande(StatutDemande statutDemande) { this.statutDemande = statutDemande; }
    public void setClient(Client client) { this.client = client; }
}
