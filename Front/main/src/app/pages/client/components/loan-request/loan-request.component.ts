import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../config';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-loan-request',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './loan-request.component.html',
  styleUrl: './loan-request.component.scss'
})
export class LoanRequestComponent {
  loanForm: FormGroup;
  submitting = false;
  showSuccessDialog = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.loanForm = this.fb.group({
      montantDemande: ['', [Validators.required, Validators.min(1000), Validators.max(1000000)]],
      motifPret: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  submitLoanRequest() {
    if (this.loanForm.valid) {
      this.submitting = true;

      const loanData = {
        ...this.loanForm.value,
        clientId: localStorage.getItem('clientId') || '1' // Default for testing
      };

      this.http.post(`${environment.apiUrl}/api/demandes-pret`, loanData)
        .subscribe({
          next: (response: any) => {
            this.submitting = false;
            
            if (response.success) {
              this.showSuccessDialog = true;
              this.loanForm.reset();
              this.snackBar.open('Demande de prêt soumise avec succès!', 'Fermer', {
                duration: 5000
              });
            } else {
              this.snackBar.open('Erreur: ' + response.message, 'Fermer', {
                duration: 5000
              });
            }
          },
          error: (error) => {
            this.submitting = false;
            console.error('Loan request error:', error);
            this.snackBar.open('Erreur lors de la soumission de la demande de prêt', 'Fermer', {
              duration: 5000
            });
          }
        });
    } else {
      this.snackBar.open('Veuillez remplir tous les champs correctement', 'Fermer', {
        duration: 3000
      });
    }
  }

  closeSuccessDialog() {
    this.showSuccessDialog = false;
  }

  getCurrentTimestamp(): number {
    return Date.now();
  }

  getErrorMessage(fieldName: string): string {
    const field = this.loanForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }
    if (field?.hasError('min')) {
      return `Le montant minimum est de ${field.errors?.['min'].min}€`;
    }
    if (field?.hasError('max')) {
      return `Le montant maximum est de ${field.errors?.['max'].max}€`;
    }
    if (field?.hasError('minlength')) {
      return `Le motif doit contenir au moins ${field.errors?.['minlength'].requiredLength} caractères`;
    }
    return '';
  }
} 