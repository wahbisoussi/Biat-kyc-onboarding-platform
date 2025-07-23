package org.ms.apigateway.projetbiatbackend.entity;
import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class PackService {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nomPack;

    private String description;

    @ElementCollection
    private List<String> servicesInclus;

    @ManyToOne
    @JoinColumn(name = "produit_id")
    private ProduitBancaire produitBancaire;

    public void setId(Long id) {
        this.id = id;
    }
}
