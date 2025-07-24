import { ProduitBancaire, Client, CarteBancaire } from './client.model';

export interface Compte {
  id?: number;
  numeroCompte?: string;
  solde?: number;
  dateCreation?: string;
  produitBancaire?: ProduitBancaire;
  client?: Client;
  carte?: CarteBancaire;
} 