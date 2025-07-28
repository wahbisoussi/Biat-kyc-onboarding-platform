import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router } from '@angular/router';
import { TypeDocument } from '../../../models/enums.model';

@Component({
  selector: 'app-upload-documents',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
    MatSelectModule,
    MatIconModule,
    MatProgressBarModule
  ],
  templateUrl: './upload-documents.component.html',
  styleUrls: ['./upload-documents.component.scss']
})
export class UploadDocumentsComponent {
  form: FormGroup;
  documentTypes: { label: string; value: TypeDocument }[] = [
    { label: 'Carte d\'identité nationale (CIN)', value: 'CIN' },
    { label: 'Fiche de paie', value: 'FICHE_PAIE' },
    { label: 'Facture d\'adresse', value: 'FACTURE_ADRESSE' },
    { label: 'Autres documents', value: 'AUTRES' }
  ];
  
  uploadedFiles: Array<{
    id: string;
    name: string;
    type: TypeDocument;
    size: number;
    progress: number;
    status: 'uploading' | 'success' | 'error';
  }> = [];

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      documentType: ['', Validators.required],
      documentFile: [null, Validators.required]
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.form.get('documentFile')?.setValue(file);
    }
  }

  uploadDocument() {
    if (this.form.valid) {
      const file = this.form.get('documentFile')?.value;
      const type = this.form.get('documentType')?.value;
      
      if (file && type) {
        const fileId = Date.now().toString();
        const newFile = {
          id: fileId,
          name: file.name,
          type: type,
          size: file.size,
          progress: 0,
          status: 'uploading' as const
        };
        
        this.uploadedFiles.push(newFile);
        
        // Simulate upload progress
        this.simulateUpload(fileId);
        
        // Reset form
        this.form.reset();
      }
    } else {
      this.form.markAllAsTouched();
    }
  }

  simulateUpload(fileId: string) {
    const file = this.uploadedFiles.find(f => f.id === fileId);
    if (file) {
      const interval = setInterval(() => {
        file.progress += 10;
        if (file.progress >= 100) {
          file.status = 'success';
          clearInterval(interval);
        }
      }, 200);
    }
  }

  removeFile(fileId: string) {
    this.uploadedFiles = this.uploadedFiles.filter(f => f.id !== fileId);
  }

  submitDocuments() {
    if (this.uploadedFiles.length > 0) {
      // Here you would typically send the documents to your backend
      console.log('Submitting documents:', this.uploadedFiles);
      
      // Redirect to pending page after successful upload
      this.router.navigate(['/authentication/pending']);
    }
  }

  getFileSize(size: number): string {
    if (size < 1024) return size + ' B';
    if (size < 1024 * 1024) return (size / 1024).toFixed(1) + ' KB';
    return (size / (1024 * 1024)).toFixed(1) + ' MB';
  }
} 