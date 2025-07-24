import { Client } from './client.model';

export interface Adresse {
  id?: number;
  paysResidence?: string;
  gouvernorat?: string;
  adresseDetaillee?: string;
  client?: Client;
} 