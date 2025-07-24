import { DemandeOuverture, Client } from './client.model';
import { TypeNotification, StatutEnvoi } from './enums.model';

export interface Notification {
  id?: number;
  typeNotification?: TypeNotification | string;
  contenuMessage?: string;
  dateEnvoi?: string;
  statutEnvoi?: StatutEnvoi | string;
  demandeOuverture?: DemandeOuverture;
  client?: Client;
  type?: TypeNotification | string;
  statut?: StatutEnvoi | string;
} 