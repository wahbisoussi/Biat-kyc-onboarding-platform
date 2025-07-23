package org.ms.apigateway.projetbiatbackend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.PrimaryKeyJoinColumn;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@PrimaryKeyJoinColumn(name = "id")
public class CompteEpargne extends Compte {  // <-- Héritage de Compte

    private Double tauxInteret;

    private Double plafondDepot;

    private Integer dureePlacement; // en mois, par exemple

    public void setId(Long id) {
        super.setId(id);
    }
}
