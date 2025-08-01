import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { RegistrationDataService } from '../../../../services/registration-data.service';

@Component({
  selector: 'app-step3-etat-civil',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './step3-etat-civil.component.html',
  styleUrls: ['./step3-etat-civil.component.scss']
})
export class Step3EtatCivilComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private registrationDataService: RegistrationDataService
  ) {
    this.form = this.fb.group({
      dateNaissance: ['', Validators.required],
      paysNaissance: ['', Validators.required],
      communeNaissance: ['', Validators.required],
      nationalite: ['', Validators.required],
      secondeNationalite: [''],
    });
  }

  nextStep() {
    if (this.form.valid) {
      // Save form data to registration service
      this.registrationDataService.updateRegistrationData(this.form.value);
      console.log('Step 3 data saved:', this.form.value);
      this.router.navigate(['../step-4']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.router.navigate(['../step-2']);
  }
}
