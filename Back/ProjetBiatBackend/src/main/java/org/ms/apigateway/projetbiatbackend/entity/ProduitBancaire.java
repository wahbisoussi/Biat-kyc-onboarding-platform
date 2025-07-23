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

public class ProduitBancaire {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nomProduit;

    private String description;

    @Lob
    private String conditionsGenerales; // texte long ou JSON

    @OneToMany(mappedBy = "produitBancaire", cascade = CascadeType.ALL)
    private List<CarteBancaire> cartes;

    @OneToMany(mappedBy = "produitBancaire", cascade = CascadeType.ALL)
    private List<PackService> packsServices;

    public void setId(Long id) {
        this.id = id;
    }
}
