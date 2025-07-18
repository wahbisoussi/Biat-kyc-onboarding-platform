package org.ms.apigateway.projetbiatbackend.entity;

public class ClientEnum {

    public enum SituationFamiliale {
        MARIE,
        CELIBATAIRE,
        VEUF,
        AUTRES
    }

    public enum TypeCompte {
        PERSONNE_MORALE,
        PROFESSIONNEL,
        PARTICULIER
    }

    public enum TypeCarte {
        VISA,
        MASTERCARD,
        AMEX,
        AUTRE
    }

    public enum ModeAlimentationCompte {
        DOMICILIATION,
        VIREMENT_EXTERNE,
        AUTRES
    }

    public enum ServiceSouhaite {
        PRELEVEMENTS,
        CREDIT_CONSO,
        CREDIT_IMMO,
        VIREMENTS,
        EPARGNE
    }

    public enum StatutLogement {
        PROPRIETAIRE,
        LOCATAIRE,
        LOGEMENT_FONCTION,
        HEBERGE_PAR_TIERS
    }

}
