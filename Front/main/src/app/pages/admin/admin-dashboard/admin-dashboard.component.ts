import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../config';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Document } from '../../../models/document.model';
import { DemandePret } from '../../../models/demande-pret.model';
import { MaterialModule } from "src/app/material.module";
import { AdminService, Client } from './AdminService';
import { FormsModule } from '@angular/forms'; // Add this import
import { BanReasonDialogComponent } from './ban-reason-dialog.component';
import { ChangeDetectorRef } from '@angular/core';



@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MaterialModule,
    FormsModule
],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  // ...existing fields...

  imageLoadError = false;

getDocumentImageUrl(cheminFichier: string): string {
  if (!cheminFichier) return '';
  const filename = cheminFichier.split('\\').pop();
  return `${environment.apiUrl}/documents/${filename}`;
}

getFileName(path: string): string {
  return path ? path.split(/[\\/]/).pop() || 'Document' : 'N/A';
}

handleImageError(event: Event) {
  this.imageLoadError = true;
}

  ocrIdNumber: string | null = null;
  ocrLoading: boolean = false;
  ocrError: string = '';

  pendingRequests: any[] = [];
  pendingDocuments: Document[] = [];
  pendingLoans: DemandePret[] = [];
  loading = false;
  error = '';
  selectedDocument: Document | null = null;
  showDocumentViewer = false;

  // Table columns
  displayedColumnsRequests = ['id', 'client', 'email', 'telephone', 'dateDemande', 'actions'];
  displayedColumnsDocuments = ['id', 'typeDocument', 'client', 'dateUpload', 'actions'];
  displayedColumnsLoans = ['id', 'client', 'montantDemande', 'motifPret', 'dateDemande', 'actions'];

  debugMode = false;
toggleDebugMode(): void {
  this.debugMode = !this.debugMode;
  this.cdr.detectChanges();
}
  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private adminService: AdminService,
    private cdr: ChangeDetectorRef,

  ) {}

  ngOnInit() {
    this.loadPendingRequests();
    this.loadPendingDocuments();
    this.loadPendingLoans();
    this.ensureAdminId();
    //FOR CLIENT BAN
    this.loadClients();
    console.log('Initial clients:', this.clients);
  }

  private ensureAdminId() {
    // If no adminId in localStorage, try to get it from the server
    if (!localStorage.getItem('adminId')) {
      this.http.get(`${environment.apiUrl}/api/admins`)
        .subscribe({
          next: (admins: any) => {
            if (admins && admins.length > 0) {
              localStorage.setItem('adminId', admins[0].id.toString());
            }
          },
          error: (error) => {
            console.error('Error getting admin ID:', error);
          }
        });
    }
  }

  loadPendingRequests() {
    this.loading = true;
    this.http.get<any[]>(`${environment.apiUrl}/api/admins/dashboard/pending-requests`)
      .subscribe({
        next: (data) => {
          this.pendingRequests = data;
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Erreur lors du chargement des demandes';
          this.loading = false;
          console.error('Error loading pending requests:', error);
        }
      });
  }

  loadPendingDocuments() {
    this.http.get<Document[]>(`${environment.apiUrl}/api/admins/dashboard/pending-documents`)
      .subscribe({
        next: (data) => {
          this.pendingDocuments = data;
        },
        error: (error) => {
          console.error('Error loading pending documents:', error);
        }
      });
  }

  loadPendingLoans() {
    this.http.get<DemandePret[]>(`${environment.apiUrl}/api/admins/dashboard/pending-loans`)
      .subscribe({
        next: (data) => {
          this.pendingLoans = data;
        },
        error: (error) => {
          console.error('Error loading pending loans:', error);
        }
      });
  }

  approveRequest(requestId: number) {
    this.http.post(`${environment.apiUrl}/api/admins/dashboard/approve-request/${requestId}`, {})
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            // Remove from local array instead of reloading
            this.pendingRequests = this.pendingRequests.filter(req => req.id !== requestId);
            this.snackBar.open('Demande approuvée avec succès', 'Fermer', { duration: 3000 });
          } else {
            this.snackBar.open('Erreur: ' + response.message, 'Fermer', { duration: 5000 });
          }
        },
        error: (error) => {
          console.error('Error approving request:', error);
          this.snackBar.open('Erreur lors de l\'approbation de la demande', 'Fermer', { duration: 5000 });
        }
      });
  }

  rejectRequest(requestId: number) {
    this.http.post(`${environment.apiUrl}/api/admins/dashboard/reject-request/${requestId}`, {})
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            // Remove from local array instead of reloading
            this.pendingRequests = this.pendingRequests.filter(req => req.id !== requestId);
            this.snackBar.open('Demande rejetée', 'Fermer', { duration: 3000 });
          } else {
            this.snackBar.open('Erreur: ' + response.message, 'Fermer', { duration: 5000 });
          }
        },
        error: (error) => {
          console.error('Error rejecting request:', error);
          this.snackBar.open('Erreur lors du rejet de la demande', 'Fermer', { duration: 5000 });
        }
      });
  }

  // Document viewer methods  
viewDocument(document: Document) {
  this.selectedDocument = document;
  this.showDocumentViewer = true;
  this.ocrIdNumber = null;
  this.ocrError = '';
  this.ocrLoading = true;

  this.http.post<any>(`${environment.apiUrl}/api/documents-ocr/extract-id/${document.id}`, {})
    .subscribe({
      next: (response) => {
        if (response.success) {
          this.ocrIdNumber = response.idNumber || 'No ID detected';
        } else {
          this.ocrError = response.message || 'OCR processing failed';
        }
        this.ocrLoading = false;
      },
      error: (error) => {
        this.ocrError = 'OCR service unavailable';
        this.ocrLoading = false;
        console.error('OCR Error:', error);
      }
    });
}

  closeDocumentViewer() {
    this.showDocumentViewer = false;
    this.selectedDocument = null;
  }

  getClientName(client: any): string {
    if (!client || (typeof client !== 'object')) return 'N/A';
    const prenom = client.prenom ? String(client.prenom).trim() : '';
    const nom = client.nom ? String(client.nom).trim() : '';
    const fullName = [prenom, nom].filter(Boolean).join(' ');
    return fullName || 'N/A';
  }

  // Document approval/rejection methods
  approveDocument(documentId: number) {
    this.http.post(`${environment.apiUrl}/api/admins/dashboard/approve-document/${documentId}`, {})
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            // Remove from local array instead of reloading
            this.pendingDocuments = this.pendingDocuments.filter(doc => doc.id !== documentId);
            this.snackBar.open('Document approuvé avec succès', 'Fermer', { duration: 3000 });
          } else {
            this.snackBar.open('Erreur: ' + response.message, 'Fermer', { duration: 5000 });
          }
        },
        error: (error) => {
          console.error('Error approving document:', error);
          this.snackBar.open('Erreur lors de l\'approbation du document', 'Fermer', { duration: 5000 });
        }
      });
  }

  rejectDocument(documentId: number) {
    this.http.post(`${environment.apiUrl}/api/admins/dashboard/reject-document/${documentId}`, {})
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            // Remove from local array instead of reloading
            this.pendingDocuments = this.pendingDocuments.filter(doc => doc.id !== documentId);
            this.snackBar.open('Document rejeté', 'Fermer', { duration: 3000 });
          } else {
            this.snackBar.open('Erreur: ' + response.message, 'Fermer', { duration: 5000 });
          }
        },
        error: (error) => {
          console.error('Error rejecting document:', error);
          this.snackBar.open('Erreur lors du rejet du document', 'Fermer', { duration: 5000 });
        }
      });
  }

  // Loan approval/rejection methods
  approveLoan(loanId: number) {
    const approvalData = {
      commentaire: 'Prêt approuvé'
    };
    
    this.http.post(`${environment.apiUrl}/api/admins/dashboard/approve-loan/${loanId}`, approvalData)
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            // Remove from local array instead of reloading
            this.pendingLoans = this.pendingLoans.filter(loan => loan.id !== loanId);
            this.snackBar.open('Prêt approuvé avec succès', 'Fermer', { duration: 3000 });
          } else {
            this.snackBar.open('Erreur: ' + response.message, 'Fermer', { duration: 5000 });
          }
        },
        error: (error) => {
          console.error('Error approving loan:', error);
          this.snackBar.open('Erreur lors de l\'approbation du prêt', 'Fermer', { duration: 5000 });
        }
      });
  }

  rejectLoan(loanId: number) {
    const rejectionData = {
      commentaire: 'Prêt rejeté'
    };
    
    this.http.post(`${environment.apiUrl}/api/admins/dashboard/reject-loan/${loanId}`, rejectionData)
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            // Remove from local array instead of reloading
            this.pendingLoans = this.pendingLoans.filter(loan => loan.id !== loanId);
            this.snackBar.open('Prêt rejeté', 'Fermer', { duration: 3000 });
          } else {
            this.snackBar.open('Erreur: ' + response.message, 'Fermer', { duration: 5000 });
          }
        },
        error: (error) => {
          console.error('Error rejecting loan:', error);
          this.snackBar.open('Erreur lors du rejet du prêt', 'Fermer', { duration: 5000 });
        }
      });
  }

// Blacklist Verification Section
idNumberToCheck: string = '';
verificationResult: { isBlacklisted: boolean, message?: string } | null = null;
recentChecks: { idNumber: string, isBlacklisted: boolean, date: Date }[] = [];
displayedColumnsRecentChecks: string[] = ['idNumber', 'status', 'date'];
isCheckingBlacklist: boolean = false; // Loading state

/**
 * Checks if an ID number exists in the blacklist
 */
checkBlacklist(): void {
  // Validate input
  if (!this.idNumberToCheck || this.idNumberToCheck.trim() === '') {
    this.snackBar.open('Veuillez entrer un numéro valide', 'Fermer', { duration: 3000 });
    return;
  }

  this.isCheckingBlacklist = true;
  this.verificationResult = null;

  this.adminService.checkBlacklist(this.idNumberToCheck.trim()).subscribe({
    next: (result: { isBlacklisted: boolean, message?: string }) => {
      this.isCheckingBlacklist = false;
      this.verificationResult = result;
      
      // Add to verification history
      this.addToVerificationHistory(this.idNumberToCheck.trim(), result.isBlacklisted);
      
      // Show appropriate notification
      const message = result.isBlacklisted 
        ? '⚠️ Ce client est dans la liste noire!' 
        : '✅ Numéro non trouvé dans la liste noire';
      this.snackBar.open(message, 'Fermer', { duration: 3000 });
    },
    error: (err: any) => {
      this.isCheckingBlacklist = false;
      console.error('Blacklist verification failed:', err);
      this.verificationResult = {
        isBlacklisted: false,
        message: 'Erreur lors de la vérification'
      };
      this.snackBar.open('Erreur lors de la vérification', 'Fermer', { duration: 3000 });
    }
  });
}

/**
 * Adds a verification result to history (max 10 entries)
 */
private addToVerificationHistory(idNumber: string, isBlacklisted: boolean): void {
  this.recentChecks.unshift({
    idNumber,
    isBlacklisted,
    date: new Date()
  });
  
  // Maintain only the last 10 verifications
  if (this.recentChecks.length > 10) {
    this.recentChecks.pop();
  }
}

/**
 * Clears the verification form
 */
clearVerification(): void {
  this.idNumberToCheck = '';
  this.verificationResult = null;
}


// Client Ban Section : 

  clients: Client[] = [];
  displayedColumns: string[] = ['id', 'nom', 'prenom', 'email', 'status', 'actions'];
  isLoading = false;

// Add to your component class
normalizeBanStatus(status: boolean | number): boolean {
  return status === true || status === 1;
}

isClientBanned(client: any): boolean {
  return client.isBanned === 1 || client.isBanned === true;
}

refreshClientList(): void {
  this.loadClients();
  this.cdr.detectChanges();
}

// Modify your loadClients to include debugging
loadClients(): void {
  this.isLoading = true;
  this.adminService.getAllClients().subscribe({
    next: (clients) => {
      console.log('Received clients:', clients);
      this.clients = clients;
      console.log('Clients loaded:', clients); // Debug log
      this.isLoading = false;
      this.cdr.detectChanges(); // Add this if using OnPush change detection
    },
    error: (error) => {
      console.error('Error loading clients:', error);
      this.isLoading = false;
    }
  });
}

  openBanDialog(client: Client): void {
    const dialogRef = this.dialog.open(BanReasonDialogComponent, {
      width: '400px',
      data: { clientName: `${client.nom} ${client.prenom}` }
    });

    dialogRef.afterClosed().subscribe(reason => {
      if (reason !== undefined) { // User provided a reason
        this.banClient(client.id, reason);
      }
    });
  }

// Modify your ban/unban methods to force UI updates
banClient(clientId: number, reason: string): void {
  this.adminService.banClient(clientId, reason).subscribe({
    next: () => {
      // Update the local client data immediately
      const client = this.clients.find(c => c.id === clientId);
      if (client) {
        client.isBanned = true;
        client.banReason = reason;
        client.banDate = new Date().toISOString();
      }
      
      this.snackBar.open('Client banned successfully', 'Close', { duration: 3000 });
      this.cdr.detectChanges(); // Force UI update
    },
    error: (error) => {
      console.error('Error banning client:', error);
      this.snackBar.open('Failed to ban client', 'Close', { duration: 5000 });
    }
  });
}

unbanClient(clientId: number): void {
  this.adminService.unbanClient(clientId).subscribe({
    next: () => {
      // Update the local client data immediately
      const client = this.clients.find(c => c.id === clientId);
      if (client) {
        client.isBanned = false;
        client.banReason = undefined;
        client.banDate = undefined;
      }
      
      this.snackBar.open('Client unbanned successfully', 'Close', { duration: 3000 });
      this.cdr.detectChanges(); // Force UI update
    },
    error: (error) => {
      console.error('Error unbanning client:', error);
      this.snackBar.open('Failed to unban client', 'Close', { duration: 5000 });
    }
  });
}

// Update getBanStatus
getBanStatus(client: Client): string {
  const isBanned = this.normalizeBanStatus(client.isBanned);
  return isBanned 
    ? `Banned (${client.banReason || 'No reason provided'})` 
    : 'Active';
}

// Update your button visibility functions
shouldShowBanButton(client: any): boolean {
  return !this.isClientBanned(client);
}

shouldShowUnbanButton(client: any): boolean {
  return this.isClientBanned(client);
}

// Add this method to your component
logClientData(): void {
  console.log('Current clients data:', this.clients);
  this.clients.forEach(client => {
    console.log(`Client ${client.id}:`, {
      isBanned: client.isBanned,
      type: typeof client.isBanned,
      normalized: this.normalizeBanStatus(client.isBanned)
    });
  });
}

} 