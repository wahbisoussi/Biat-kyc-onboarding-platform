import { TypeDocument } from './enums.model';
import { Client, DemandeOuverture } from './client.model';

export interface Document {
  id?: number;
  typeDocument?: TypeDocument | string;
  cheminFichier?: string;
  dateUpload?: string;
  client?: Client;
  demandeOuverture?: DemandeOuverture;
  numeroIdentite?: string; // CIN or passport number extracted by OCR
}