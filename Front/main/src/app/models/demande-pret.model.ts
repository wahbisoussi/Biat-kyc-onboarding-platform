import { Client, Admin } from './client.model';

export interface DemandePret {
  id?: number;
  client?: Client;
  montantDemande?: number;
  motifPret?: string;
  dateDemande?: string;
  statutDemande?: 'EN_ATTENTE' | 'VALIDE' | 'REJETEE';
  commentaireAdmin?: string;
  dateDecision?: string;
  adminDecision?: Admin;
} 