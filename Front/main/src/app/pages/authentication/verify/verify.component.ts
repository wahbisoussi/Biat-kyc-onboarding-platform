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
  selector: 'app-verify',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.scss']
})
export class VerifyComponent implements OnInit {
  form: FormGroup;
  loading = false;
  codeSent = false;
  error = '';
  email = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      code: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });
  }

  ngOnInit() {
    // Try to pre-fill email from URL parameters or localStorage
    this.route.queryParams.subscribe(params => {
      if (params['email']) {
        this.email = params['email'];
        this.form.patchValue({ email: this.email });
      }
    });
    
    // If no email in URL, try localStorage
    if (!this.email) {
      const user = localStorage.getItem('user');
      const clientId = localStorage.getItem('clientId');
      
      if (user) {
        const userData = JSON.parse(user);
        this.email = userData.email || '';
        this.form.patchValue({ email: this.email });
      } else if (clientId) {
        const registrationData = localStorage.getItem('registrationData');
        if (registrationData) {
          const data = JSON.parse(registrationData);
          this.email = data.email || '';
          this.form.patchValue({ email: this.email });
        }
      }
    }
  }

  sendVerificationCode() {
    const email = this.form.value.email;
    if (!email) {
      this.error = 'Veuillez saisir votre adresse email';
      return;
    }

    this.loading = true;
    this.http.post(`${environment.apiUrl}/api/auth/send-verification`, { email: email })
      .subscribe({
        next: (response: any) => {
          this.loading = false;
          if (response.success) {
            this.codeSent = true;
            this.error = '';
            this.email = email; // Update the email for verification
          } else {
            this.error = response.message || 'Erreur lors de l\'envoi du code';
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Error sending verification code:', error);
          this.error = 'Erreur lors de l\'envoi du code de vérification';
        }
      });
  }

  verifyCode() {
    if (this.form.valid) {
      this.loading = true;
      
      this.http.post(`${environment.apiUrl}/api/auth/verify-code`, {
        email: this.form.value.email,
        code: this.form.value.code
      })
      .subscribe({
        next: (response: any) => {
          this.loading = false;
          if (response.success) {
            // Store client ID if provided
            if (response.clientId) {
              localStorage.setItem('clientId', response.clientId.toString());
            }
            
            // Clear registration data
            localStorage.removeItem('registrationData');
            
            // Redirect directly to pending page
            this.router.navigate(['/authentication/pending']);
          } else {
            this.error = response.message || 'Code invalide';
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Error verifying code:', error);
          this.error = 'Erreur lors de la vérification du code';
        }
      });
    } else {
      this.form.markAllAsTouched();
    }
  }

  resendCode() {
    this.sendVerificationCode();
  }
} 