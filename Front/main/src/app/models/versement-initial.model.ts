import { ModeVersement } from './enums.model';
import { DemandeOuverture } from './client.model';

export interface VersementInitial {
  id?: number;
  montant?: number;
  dateVersement?: string;
  modeVersement?: ModeVersement | string;
  demandeOuverture?: DemandeOuverture;
} 