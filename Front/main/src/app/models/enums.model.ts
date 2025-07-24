export type SituationFamiliale =
  | 'MARIE'
  | 'CELIBATAIRE'
  | 'VEUF'
  | 'AUTRES';

export type TypeCompte =
  | 'PERSONNE_MORALE'
  | 'PROFESSIONNEL'
  | 'PARTICULIER';

export type TypeCarte =
  | 'VISA'
  | 'MASTERCARD'
  | 'AMEX'
  | 'AUTRE';

export type ModeAlimentationCompte =
  | 'DOMICILIATION'
  | 'VIREMENT_EXTERNE'
  | 'AUTRES';

export type ServiceSouhaite =
  | 'PRELEVEMENTS'
  | 'CREDIT_CONSO'
  | 'CREDIT_IMMO'
  | 'VIREMENTS'
  | 'EPARGNE';

export type StatutLogement =
  | 'PROPRIETAIRE'
  | 'LOCATAIRE'
  | 'LOGEMENT_FONCTION'
  | 'HEBERGE_PAR_TIERS';

export type StatutEnvoi = 'ENVOYE' | 'ECHEC' | 'EN_ATTENTE';

export type TypeNotification = 'SMS' | 'EMAIL' | 'APPEL';

export type ModeVersement = 'ESPECE' | 'VIREMENT' | 'CHEQUE';

export type TypeDocument = 'FICHE_PAIE' | 'FACTURE_ADRESSE' | 'CIN' | 'AUTRES';

export type MoyenValidation = 'SMS' | 'COURRIER' | 'APPEL' | 'SUR_PLACE';

export type StatutDemande = 'EN_ATTENTE' | 'VALIDE' | 'REJETEE'; 