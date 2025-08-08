import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MaterialModule } from 'src/app/material.module';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../config';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-login',
  imports: [RouterModule, MaterialModule, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './side-login.component.html',
})
export class AppSideLoginComponent {
  constructor(private router: Router, private http: HttpClient) {}

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
    userType: new FormControl('client', [Validators.required]),
  });

  get f() {
    return this.form.controls;
  }

  private handleBannedUser(error: any): boolean {
    if (error.error?.banned) {
      alert(`⛔ COMPTE SUSPENDU\n\n${error.error.message}\n\nContactez le support pour plus d'informations.`);
      return true;
    }
    return false;
  }

  submit() {
    if (this.form.valid) {
      const credentials = {
        email: this.form.value.email,
        password: this.form.value.password
      };

      const endpoint = this.form.value.userType === 'admin' ? '/api/auth/login/admin' : '/api/auth/login/client';
      
      this.http.post(`${environment.apiUrl}${endpoint}`, credentials)
        .subscribe({
          next: (response: any) => {
            if (response.success) {
              // Store user data
              localStorage.setItem('user', JSON.stringify(response));
              localStorage.setItem('userType', this.form.value.userType || 'client');
              
              if (this.form.value.userType === 'admin') {
                localStorage.setItem('adminId', response.adminId);
                this.router.navigate(['/admin/dashboard']);
              } else {
                localStorage.setItem('clientId', response.clientId);
                this.router.navigate(['/client/' + response.clientId]);
              }
            } else {
              // Check if verification is needed
              if (response.needsVerification) {
                // Store email for verification
                const email = this.form.value.email || '';
                localStorage.setItem('verificationEmail', email);
                this.router.navigate(['/authentication/verify'], {
                  queryParams: { email: email }
                });
              } else {
                alert(response.message || 'Erreur de connexion');
              }
            }
          },
          error: (error) => {
            // New banned user check (added before existing error handling)
            if (this.handleBannedUser(error)) {
              return;
            }
            
            // Keep all existing error handling below (unchanged)
            if (error.error && error.error.rejected) {
              alert('❌ ' + error.error.message + '\n\nVotre demande d\'ouverture de compte a été rejetée. Veuillez nous contacter pour plus d\'informations.');
            } else {
              console.error('Login error:', error);
              alert('Erreur de connexion. Veuillez vérifier vos identifiants.');
            }
          }
        });
    } else {
      this.form.markAllAsTouched();
    }
  }
}