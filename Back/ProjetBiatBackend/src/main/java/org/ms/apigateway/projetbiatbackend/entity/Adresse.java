package org.ms.apigateway.projetbiatbackend.entity;

import jakarta.persistence.Embeddable;
import lombok.*;

@Embeddable
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Adresse {
    private String paysResidence;
    private String gouvernorat;
    private String adresseDetaillee; // rue, numero, etc.
}
