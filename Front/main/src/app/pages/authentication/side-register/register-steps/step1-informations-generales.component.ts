import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { RegistrationDataService } from '../../../../services/registration-data.service';

@Component({
  selector: 'app-step1-informations-generales',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  templateUrl: './step1-informations-generales.component.html',
  styleUrls: ['./step1-informations-generales.component.scss']
})
export class Step1InformationsGeneralesComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private registrationDataService: RegistrationDataService
  ) {
    this.form = this.fb.group({
      civilite: ['', Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      nomJeuneFille: [''],
      email: ['', [Validators.required, Validators.email]],
      confirmationEmail: ['', [Validators.required, Validators.email]],
      clientBiat: [null, Validators.required],
      codeClient: [''],
      demandeCreditImmediate: [null, Validators.required],
      signatureConfidentialite: [false, Validators.requiredTrue],
    });
  }

  nextStep() {
    if (this.form.valid) {
      // Save form data to registration service
      this.registrationDataService.updateRegistrationData(this.form.value);
      console.log('Step 1 data saved:', this.form.value);
      this.router.navigate(['../step-2']);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
