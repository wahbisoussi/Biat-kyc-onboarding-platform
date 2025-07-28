import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-verify-pwd',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './verify-pwd.component.html',
  styleUrls: ['./verify-pwd.component.scss']
})
export class VerifyPwdComponent implements OnInit {
  form: FormGroup;
  userEmail: string = '';

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      resetCode: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Get email from query parameters
    this.route.queryParams.subscribe(params => {
      this.userEmail = params['email'] || '';
    });
  }

  onSubmit() {
    if (this.form.valid) {
      // Here you would typically call your backend API to verify the reset code
      console.log('Verifying reset code:', this.form.value.resetCode);
      
      // Redirect to new password page after successful verification
      this.router.navigate(['/authentication/new-password'], {
        queryParams: { 
          email: this.userEmail,
          code: this.form.value.resetCode 
        }
      });
    } else {
      this.form.markAllAsTouched();
    }
  }

  resendCode() {
    // Here you would call your backend API to resend the reset code
    console.log('Resending reset code to:', this.userEmail);
  }

  goBackToForgotPassword() {
    this.router.navigate(['/authentication/forgot-password']);
  }
} 