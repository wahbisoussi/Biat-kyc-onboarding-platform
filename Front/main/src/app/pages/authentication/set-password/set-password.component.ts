import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../config';

@Component({
  selector: 'app-set-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './set-password.component.html',
  styleUrls: ['./set-password.component.scss']
})
export class SetPasswordComponent implements OnInit {
  form: FormGroup;
  loading = false;
  error = '';
  success = false;
  email = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {
    this.form = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit() {
    // Get email from query parameters or localStorage
    this.route.queryParams.subscribe(params => {
      if (params['email']) {
        this.email = params['email'];
      }
    });
    
    // If no email in URL, try localStorage
    if (!this.email) {
      const user = localStorage.getItem('user');
      const registrationData = localStorage.getItem('registrationData');
      
      if (user) {
        const userData = JSON.parse(user);
        this.email = userData.email || '';
      } else if (registrationData) {
        const data = JSON.parse(registrationData);
        this.email = data.email || '';
      }
    }
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  setPassword() {
    if (this.form.valid) {
      this.loading = true;
      
      const requestData = {
        email: this.email,
        newPassword: this.form.value.password
      };
      
      console.log('Setting password for email:', this.email);
      console.log('Request data:', requestData);
      
      this.http.put(`${environment.apiUrl}/api/auth/set-password`, requestData)
      .subscribe({
        next: (response: any) => {
          this.loading = false;
          console.log('Password set response:', response);
          if (response.success) {
            this.success = true;
            // Clear any stored registration data
            localStorage.removeItem('registrationData');
            localStorage.removeItem('clientId');
            
            // Redirect to pending page after 2 seconds
            setTimeout(() => {
              this.router.navigate(['/authentication/pending']);
            }, 2000);
          } else {
            this.error = response.message || 'Erreur lors de la définition du mot de passe';
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Error setting password:', error);
          console.error('Error details:', error.error);
          this.error = error.error?.message || 'Erreur lors de la définition du mot de passe';
        }
      });
    } else {
      this.form.markAllAsTouched();
    }
  }
} 