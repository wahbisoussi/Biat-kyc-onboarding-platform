import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../config';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-document-upload',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatProgressBarModule,
    MatIconModule
  ],
  templateUrl: './document-upload.component.html',
  styleUrl: './document-upload.component.scss'
})
export class DocumentUploadComponent {
  uploadForm: FormGroup;
  selectedFile: File | null = null;
  uploading = false;
  uploadProgress = 0;

  documentTypes = [
    { value: 'FICHE_PAIE', label: 'Fiche de paie' },
    { value: 'FACTURE_ADRESSE', label: 'Facture avec adresse' },
    { value: 'CIN', label: 'Carte d\'identité nationale' },
    { value: 'AUTRES', label: 'Autres documents' }
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {
    this.uploadForm = this.fb.group({
      typeDocument: ['', Validators.required],
      file: [null, Validators.required]
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      // Check file type (PDF or image)
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        this.snackBar.open('Format de fichier non supporté. Veuillez sélectionner un PDF ou une image.', 'Fermer', {
          duration: 5000
        });
        return;
      }
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        this.snackBar.open('Fichier trop volumineux. Taille maximale: 5MB', 'Fermer', {
          duration: 5000
        });
        return;
      }

      this.selectedFile = file;
      this.uploadForm.patchValue({ file: file });
    }
  }

  uploadDocument() {
    if (this.uploadForm.valid && this.selectedFile) {
      this.uploading = true;
      this.uploadProgress = 0;

      const formData = new FormData();
      formData.append('file', this.selectedFile);
      formData.append('typeDocument', this.uploadForm.get('typeDocument')?.value);
      
      // Get client ID from localStorage or route params
      const clientId = localStorage.getItem('clientId') || '1'; // Default to 1 for testing
      formData.append('clientId', clientId);

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        if (this.uploadProgress < 90) {
          this.uploadProgress += 10;
        }
      }, 200);

      this.http.post(`${environment.apiUrl}/api/documents/upload`, formData)
        .subscribe({
          next: (response: any) => {
            clearInterval(progressInterval);
            this.uploadProgress = 100;
            
            if (response.success) {
              this.snackBar.open('Document uploadé avec succès!', 'Fermer', {
                duration: 3000
              });
              this.uploadForm.reset();
              this.selectedFile = null;
              this.uploadProgress = 0;
            } else {
              this.snackBar.open('Erreur lors de l\'upload: ' + response.message, 'Fermer', {
                duration: 5000
              });
            }
            this.uploading = false;
          },
          error: (error) => {
            clearInterval(progressInterval);
            this.uploadProgress = 0;
            this.uploading = false;
            
            console.error('Upload error:', error);
            this.snackBar.open('Erreur lors de l\'upload du document', 'Fermer', {
              duration: 5000
            });
          }
        });
    } else {
      this.snackBar.open('Veuillez sélectionner un fichier et un type de document', 'Fermer', {
        duration: 3000
      });
    }
  }

  getFileName(): string {
    return this.selectedFile ? this.selectedFile.name : 'Aucun fichier sélectionné';
  }

  getFileSize(): string {
    if (!this.selectedFile) return '';
    const sizeInMB = (this.selectedFile.size / (1024 * 1024)).toFixed(2);
    return `${sizeInMB} MB`;
  }
}
