package org.ms.apigateway.projetbiatbackend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import com.fasterxml.jackson.annotation.JsonIgnore;

import org.ms.apigateway.projetbiatbackend.entity.ClientEnum.*;  // Import enums

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String civilite; // Madame/Monsieur

    private String nom;

    private String prenom;

    private String nomJeuneFille;

    private String email;

    private String motDePasse;

    private String confirmationEmail;

    private Boolean clientBiat;

    private String codeClient; // si clientBiat == true

    private Boolean demandeCreditImmediate;

    private Boolean signatureConfidentialite;

    private LocalDate dateNaissance;

    private String paysNaissance;

    private String communeNaissance;

    private String nationalite;

    private String secondeNationalite;

    @Enumerated(EnumType.STRING)
    private SituationFamiliale situationFamiliale;

    private Boolean exerceActivitePro;

    private String domaineActivite;

    private String profession;

    @Enumerated(EnumType.STRING)
    private TypeCompte typeCompteSouhaite;

    private Double revenuNetMensuel;

    @ElementCollection(fetch = FetchType.EAGER)
    @Enumerated(EnumType.STRING)
    private Set<TypeCarte> eligibiliteCartes;

    @ElementCollection(fetch = FetchType.EAGER)
    @Enumerated(EnumType.STRING)
    private Set<ModeAlimentationCompte> methodesAlimentationCompte;

    @ElementCollection(fetch = FetchType.EAGER)
    @Enumerated(EnumType.STRING)
    private Set<ServiceSouhaite> servicesSouhaites;

    private Boolean signatureElectronique;

    private String signatureNom; // typed signature from frontend

    private String telephoneMobile;

    private String telephoneDomicile;

    @Enumerated(EnumType.STRING)
    private StatutLogement statutLogement;

    //links

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "adresse_id")
    private Adresse adresse;

    @JsonIgnore
    @OneToMany(mappedBy = "client", cascade = CascadeType.ALL)
    private List<DemandeOuverture> demandes;

    @JsonIgnore
    @OneToMany(mappedBy = "client", cascade = CascadeType.ALL)
    private List<Compte> comptes;

    public void setId(Long id) {
        this.id = id;
    }

    // Explicit getters and setters for Lombok compatibility
    public Long getId() { return id; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
    public String getEmail() { return email; }
    public String getMotDePasse() { return motDePasse; }
    public String getTelephoneMobile() { return telephoneMobile; }
    
    public void setNom(String nom) { this.nom = nom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public void setEmail(String email) { this.email = email; }
    public void setMotDePasse(String motDePasse) { this.motDePasse = motDePasse; }
    public void setTelephoneMobile(String telephoneMobile) { this.telephoneMobile = telephoneMobile; }

    // Add these to your existing Client.java entity
    @Column(nullable = false, columnDefinition = "BOOLEAN DEFAULT FALSE")
    private boolean isBanned = false;

    @Column
    private String banReason;

    @Column
    private LocalDateTime banDate;
}
