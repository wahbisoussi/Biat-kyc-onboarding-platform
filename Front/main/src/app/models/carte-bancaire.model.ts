import { TypeCarte } from './enums.model';
import { Client, Compte, ProduitBancaire } from './client.model';

export interface CarteBancaire {
  id?: number;
  numeroCarte?: string;
  typeCarte?: TypeCarte | string;
  dateExpiration?: string;
  client?: Client;
  eligibilityConditions?: string;
  compte?: Compte;
  produitBancaire?: ProduitBancaire;
} 