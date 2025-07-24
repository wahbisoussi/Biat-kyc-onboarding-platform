import { TypeCompte, StatutDemande, MoyenValidation } from './enums.model';
import { VersementInitial } from './versement-initial.model';
import { ProduitBancaire } from './produit-bancaire.model';
import { PackService } from './pack-service.model';
import { CarteBancaire } from './carte-bancaire.model';
import { Client } from './client.model';
import { Admin } from './admin.model';
import { Document } from './document.model';

export interface DemandeOuverture {
  id?: number;
  dateDemande?: string;
  typeCompteDemande?: TypeCompte | string;
  statutDemande?: StatutDemande | string;
  versementInitial?: VersementInitial;
  produitBancaireSelectionne?: ProduitBancaire;
  packServiceSelectionne?: PackService;
  carteChoisie?: CarteBancaire;
  moyenValidation?: MoyenValidation | string;
  dateValidation?: string;
  signatureElectroniqueDemande?: boolean;
  client?: Client;
  admin?: Admin;
  documents?: Document[];
  produitsAssocies?: ProduitBancaire[];
} 