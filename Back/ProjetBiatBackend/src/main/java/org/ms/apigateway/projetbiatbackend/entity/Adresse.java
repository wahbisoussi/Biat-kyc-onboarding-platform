package org.ms.apigateway.projetbiatbackend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Embeddable;
import jakarta.persistence.OneToOne;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Adresse {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String paysResidence;
    private String gouvernorat;
    private String adresseDetaillee; // rue, numero, etc.

    @JsonIgnore
    @OneToOne(mappedBy = "adresse")
    private Client client;

    public void setId(Long id) {
        this.id = id;
    }
}
