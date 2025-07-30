import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../config';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  form: FormGroup;
  loading = false;
  success = false;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private http: HttpClient
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get f() {
    return this.form.controls;
  }

  submit() {
    if (this.form.valid) {
      this.loading = true;
      
      this.http.post(`${environment.apiUrl}/api/auth/forgot-password`, {
        email: this.form.value.email
      })
      .subscribe({
        next: (response: any) => {
          this.loading = false;
          if (response.success) {
            this.success = true;
            // Store email for password reset
            localStorage.setItem('resetEmail', this.form.value.email);
            setTimeout(() => {
              this.router.navigate(['/authentication/new-password']);
            }, 2000);
          } else {
            alert(response.message || 'Erreur lors de l\'envoi de l\'email');
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Forgot password error:', error);
          alert('Erreur lors de l\'envoi de l\'email. Veuillez réessayer.');
        }
      });
    } else {
      this.form.markAllAsTouched();
    }
  }

  backToLogin() {
    this.router.navigate(['/authentication/login']);
  }
} 