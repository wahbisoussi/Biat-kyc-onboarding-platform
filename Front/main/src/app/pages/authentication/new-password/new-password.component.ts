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
  selector: 'app-new-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './new-password.component.html',
  styleUrls: ['./new-password.component.scss']
})
export class NewPasswordComponent {
  form: FormGroup;
  loading = false;
  error = '';
  success = false;
  email = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.form = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit() {
    // Get email from localStorage for password reset
    this.email = localStorage.getItem('resetEmail') || '';
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  get f() {
    return this.form.controls;
  }

  submit() {
    if (this.form.valid) {
      this.loading = true;
      
      this.http.put(`${environment.apiUrl}/api/auth/reset-password`, {
        email: this.email,
        newPassword: this.form.value.newPassword
      })
      .subscribe({
        next: (response: any) => {
          this.loading = false;
          if (response.success) {
            this.success = true;
            setTimeout(() => {
              this.router.navigate(['/authentication/login']);
            }, 3000);
          } else {
            this.error = response.message || 'Erreur lors de la réinitialisation';
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Reset password error:', error);
          this.error = 'Erreur lors de la réinitialisation du mot de passe';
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