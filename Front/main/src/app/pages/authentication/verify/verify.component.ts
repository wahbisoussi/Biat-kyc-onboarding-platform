import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-verify',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.scss']
})
export class VerifyComponent {
  form: FormGroup;
  verificationType: 'registration' | 'login' = 'registration';

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      emailCode: ['', Validators.required],
      smsCode: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      // Here you would typically call your backend API to verify the codes
      console.log('Verification codes:', this.form.value);
      
      if (this.verificationType === 'registration') {
        // Redirect to document upload page after successful registration verification
        this.router.navigate(['/authentication/upload-documents']);
      } else {
        // Redirect to client dashboard after successful login verification
        this.router.navigate(['/client']);
      }
    } else {
      this.form.markAllAsTouched();
    }
  }

  resendCode(type: 'email' | 'sms') {
    // Here you would call your backend API to resend the verification code
    console.log(`Resending ${type} code...`);
  }
} 