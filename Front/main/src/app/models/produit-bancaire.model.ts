import { CarteBancaire, PackService } from './client.model';

export interface ProduitBancaire {
  id?: number;
  nomProduit?: string;
  description?: string;
  conditionsGenerales?: string;
  cartes?: CarteBancaire[];
  packsServices?: PackService[];
} 