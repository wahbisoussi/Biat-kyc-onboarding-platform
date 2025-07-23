package org.ms.apigateway.projetbiatbackend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Data
public class Admin {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    private String prenom;

    private String email;

    private String motDePasse;

    private String telephone;

    // Table Links later

    @OneToMany(mappedBy = "admin", cascade = CascadeType.ALL)
    private List<DemandeOuverture> demandesTraitees;

    public void setId(Long id) {
        this.id = id;
    }
}
