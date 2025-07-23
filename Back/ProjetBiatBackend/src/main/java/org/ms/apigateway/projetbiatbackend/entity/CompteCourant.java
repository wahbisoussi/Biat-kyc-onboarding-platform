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
public class CompteCourant extends Compte {

    private Double decouvertAutorise;

    private Double fraisMensuels;

    public void setId(Long id) {
        super.setId(id);
    }
}
