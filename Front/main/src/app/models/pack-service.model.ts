import { ProduitBancaire } from './client.model';

export interface PackService {
  id?: number;
  nomPack?: string;
  description?: string;
  servicesInclus?: string[];
  produitBancaire?: ProduitBancaire;
} 