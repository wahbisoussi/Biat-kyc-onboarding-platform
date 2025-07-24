import { DemandeOuverture } from './client.model';

export interface Admin {
  id?: number;
  nom?: string;
  prenom?: string;
  email?: string;
  motDePasse?: string;
  telephone?: string;
  demandesTraitees?: DemandeOuverture[];
} 