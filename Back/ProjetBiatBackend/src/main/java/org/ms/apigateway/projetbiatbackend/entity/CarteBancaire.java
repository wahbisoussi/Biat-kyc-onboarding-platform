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

public class CarteBancaire {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String numeroCarte;

    @Enumerated(EnumType.STRING)
    private ClientEnum.TypeCarte typeCarte;

    private LocalDate dateExpiration;

    @ManyToOne
    private Client client;

    private String eligibilityConditions;

    @OneToOne(mappedBy = "carte")
    private Compte compte;

    @ManyToOne
    @JoinColumn(name = "produit_id")
    private ProduitBancaire produitBancaire;

    public void setId(Long id) {
        this.id = id;
    }
}
