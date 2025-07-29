export interface Adresse {
  id?: number;
  paysResidence?: string;
  gouvernorat?: string;
  adresseDetaillee?: string;
}

export interface DemandeOuverture {
  id?: number;
  dateDemande?: string;
  typeCompteDemande?: string;
  statutDemande?: string;
  versementInitial?: VersementInitial;
  produitBancaireSelectionne?: ProduitBancaire;
  packServiceSelectionne?: PackService;
  carteChoisie?: CarteBancaire;
  moyenValidation?: string;
  dateValidation?: string;
  signatureElectroniqueDemande?: boolean;
  client?: Client;
  admin?: Admin;
  documents?: Document[];
  produitsAssocies?: ProduitBancaire[];
}

export interface Compte {
  id?: number;
  numeroCompte?: string;
  solde?: number;
  dateCreation?: string;
  produitBancaire?: ProduitBancaire;
  client?: Client;
  carte?: CarteBancaire;
}

export interface Client {
  id?: number;
  civilite?: string;
  nom?: string;
  prenom?: string;
  nomJeuneFille?: string;
  email?: string;
  confirmationEmail?: string;
  clientBiat?: boolean;
  codeClient?: string;
  demandeCreditImmediate?: boolean;
  signatureConfidentialite?: boolean;
  dateNaissance?: string;
  paysNaissance?: string;
  communeNaissance?: string;
  nationalite?: string;
  secondeNationalite?: string;
  situationFamiliale?: string;
  exerceActivitePro?: boolean;
  domaineActivite?: string;
  profession?: string;
  typeCompteSouhaite?: string;
  revenuNetMensuel?: number;
  eligibiliteCartes?: string[];
  methodesAlimentationCompte?: string[];
  servicesSouhaites?: string[];
  signatureElectronique?: boolean;
  signatureNom?: string;
  telephoneMobile?: string;
  telephoneDomicile?: string;
  statutLogement?: string;
  adresse?: Adresse;
  demandes?: DemandeOuverture[];
  comptes?: Compte[];
}

export interface CarteBancaire {
  id?: number;
  numeroCarte?: string;
  typeCarte?: string;
  dateExpiration?: string;
  client?: Client;
  eligibilityConditions?: string;
  compte?: Compte;
  produitBancaire?: ProduitBancaire;
}

export interface ProduitBancaire {
  id?: number;
  nomProduit?: string;
  description?: string;
  conditionsGenerales?: string;
  cartes?: CarteBancaire[];
  packsServices?: PackService[];
}

export interface PackService {
  id?: number;
  nomPack?: string;
  description?: string;
  servicesInclus?: string[];
  produitBancaire?: ProduitBancaire;
}

export interface VersementInitial {
  id?: number;
  montant?: number;
  dateVersement?: string;
  modeVersement?: string;
  demandeOuverture?: DemandeOuverture;
}

export interface Document {
  id?: number;
  typeDocument?: string;
  cheminFichier?: string;
  dateUpload?: string;
  client?: Client;
  demandeOuverture?: DemandeOuverture;
}

export interface Admin {
  id?: number;
  nom?: string;
  prenom?: string;
  email?: string;
  motDePasse?: string;
  telephone?: string;
  demandesTraitees?: DemandeOuverture[];
} 