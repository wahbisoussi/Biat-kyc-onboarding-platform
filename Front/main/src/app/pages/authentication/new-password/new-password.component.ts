import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-new-password',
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
  templateUrl: './new-password.component.html',
  styleUrls: ['./new-password.component.scss']
})
export class NewPasswordComponent implements OnInit {
  form: FormGroup;
  userEmail: string = '';
  resetCode: string = '';
  hidePassword = true;
  hideConfirmPassword = true;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit() {
    // Get email and code from query parameters
    this.route.queryParams.subscribe(params => {
      this.userEmail = params['email'] || '';
      this.resetCode = params['code'] || '';
    });
  }

  passwordMatchValidator(control: AbstractControl): {[key: string]: any} | null {
    const password = control.get('newPassword');
    const confirmPassword = control.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { 'passwordMismatch': true };
    }
    return null;
  }

  onSubmit() {
    if (this.form.valid) {
      // Here you would typically call your backend API to update the password
      console.log('Updating password for:', this.userEmail);
      console.log('New password:', this.form.value.newPassword);
      
      // Redirect to login page after successful password update
      this.router.navigate(['/authentication/login']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  goBackToVerify() {
    this.router.navigate(['/authentication/verify-pwd'], {
      queryParams: { email: this.userEmail }
    });
  }

  getPasswordError(): string {
    const passwordControl = this.form.get('newPassword');
    if (passwordControl?.hasError('required')) {
      return 'Le mot de passe est requis';
    }
    if (passwordControl?.hasError('minlength')) {
      return 'Le mot de passe doit contenir au moins 8 caractères';
    }
    return '';
  }

  getConfirmPasswordError(): string {
    const confirmPasswordControl = this.form.get('confirmPassword');
    if (confirmPasswordControl?.hasError('required')) {
      return 'La confirmation du mot de passe est requise';
    }
    if (this.form.hasError('passwordMismatch')) {
      return 'Les mots de passe ne correspondent pas';
    }
    return '';
  }
} 