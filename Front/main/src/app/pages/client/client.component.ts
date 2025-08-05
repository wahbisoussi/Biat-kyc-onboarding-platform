import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../config';
import { DocumentUploadComponent } from "./components/document-upload/document-upload.component";
import { PersonalInfoComponent } from "./components/personal-info/personal-info.component";
import { ProfessionalInfoComponent } from "./components/professional-info/professional-info.component";
import { ContactDetailsComponent } from "./components/contact-details/contact-details.component";
import { LoanRequestComponent } from "./components/loan-request/loan-request.component";

interface Client {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  eligibiliteCartes?: string[];
  solde?: number;
}

interface Transaction {
  id: number;
  date: string;
  description: string;
  montant: number;
  type: 'DEBIT' | 'CREDIT';
}

@Component({
  selector: 'app-client',
  imports: [
    CommonModule,
    DocumentUploadComponent, 
    PersonalInfoComponent, 
    ProfessionalInfoComponent, 
    ContactDetailsComponent, 
    LoanRequestComponent
  ],
  templateUrl: './client.component.html',
  styleUrl: './client.component.scss'
})
export class ClientComponent implements OnInit {
  client: Client | null = null;
  loading = true;
  error = '';
  transactions: Transaction[] = [];
  selectedCardType = 'Visa Classic'; // Default card type
  cardBalance = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadClientData();
  }

  loadClientData() {
    const clientId = localStorage.getItem('clientId');
    console.log('Client ID from localStorage:', clientId);
    
    if (!clientId) {
      this.error = 'ID client non trouvé';
      this.loading = false;
      return;
    }

    // Convert to number if it's a string
    const numericClientId = parseInt(clientId, 10);
    if (isNaN(numericClientId)) {
      this.error = 'ID client invalide';
      this.loading = false;
      return;
    }

    console.log('Making API call to:', `${environment.apiUrl}/api/clients/${numericClientId}`);
    
    this.http.get(`${environment.apiUrl}/api/clients/${numericClientId}`)
      .subscribe({
        next: (response: any) => {
          console.log('Client data received:', response);
          this.client = response;
          this.generateCardBalance();
          this.generateTransactions(); // Move this here so we have client ID
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading client data:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.message);
          
          // Fallback to mock data if API fails
          console.log('Using fallback mock data');
          this.client = {
            id: numericClientId,
            nom: 'Client',
            prenom: 'Test',
            email: 'test@example.com',
            eligibiliteCartes: ['Visa Classic']
          };
          this.generateCardBalance();
          this.generateTransactions();
          this.loading = false;
          
          // Show warning but don't block the UI
          this.error = 'Mode démo: données simulées (API non disponible)';
        }
      });
  }

  generateCardBalance() {
    if (this.client) {
      // Generate a unique balance based on client ID
      const clientId = this.client.id;
      const baseBalance = 500 + (clientId * 123.45) % 2000; // Random but consistent for each client
      this.cardBalance = Math.round(baseBalance * 100) / 100; // Round to 2 decimal places
    }
  }

  generateTransactions() {
    const clientId = this.client?.id || 1;
    const baseAmount = 50 + (clientId * 17) % 200; // Base amount for consistency
    
    const transactionTypes = [
      { description: 'Retrait ATM', type: 'DEBIT' as const },
      { description: 'Paiement carte', type: 'DEBIT' as const },
      { description: 'Virement reçu', type: 'CREDIT' as const },
      { description: 'Salaire', type: 'CREDIT' as const },
      { description: 'Achat en ligne', type: 'DEBIT' as const },
      { description: 'Remboursement', type: 'CREDIT' as const },
      { description: 'Frais bancaires', type: 'DEBIT' as const }
    ];

    this.transactions = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      const transactionType = transactionTypes[Math.floor((clientId + i) % transactionTypes.length)];
      const amount = baseAmount + (clientId * i * 5) % 150;
      
      this.transactions.push({
        id: i + 1,
        date: date.toISOString().split('T')[0],
        description: transactionType.description,
        montant: amount,
        type: transactionType.type
      });
    }
  }

  getClientFullName(): string {
    if (!this.client) return '';
    return `${this.client.prenom} ${this.client.nom}`.trim();
  }

  getCardImage(): string {
    // Return placeholder image path based on card type
    switch (this.selectedCardType) {
      case 'Visa Classic':
        return 'assets/images/cartes/visa.png';
      case 'Mastercard Gold':
        return 'assets/images/cartes/mastercard.png';
      case 'American Express':
        return 'assets/images/cartes/amex.png';
      default:
        return 'assets/images/cartes/visa.png';
    }
  }
}
