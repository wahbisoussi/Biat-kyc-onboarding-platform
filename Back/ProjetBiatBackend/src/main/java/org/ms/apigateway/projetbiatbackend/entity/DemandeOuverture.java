package org.ms.apigateway.projetbiatbackend.entity;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnore;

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
    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "admin_id")
    private Admin admin;

    @JsonIgnore
    @OneToMany(mappedBy = "demandeOuverture", cascade = CascadeType.ALL)
    private List<Document> documents;

    @JsonIgnore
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
