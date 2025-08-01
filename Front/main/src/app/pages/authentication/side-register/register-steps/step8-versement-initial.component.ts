import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { RegistrationDataService } from '../../../../services/registration-data.service';

@Component({
  selector: 'app-step8-versement-initial',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './step8-versement-initial.component.html',
  styleUrls: ['./step8-versement-initial.component.scss']
})
export class Step8VersementInitialComponent {
  form: FormGroup;
  modes = [
    { label: 'Espèce', value: 'ESPECE' },
    { label: 'Virement', value: 'VIREMENT' },
    { label: 'Chèque', value: 'CHEQUE' }
  ];

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private registrationDataService: RegistrationDataService
  ) {
    this.form = this.fb.group({
      versementInitial: this.fb.group({
        montant: ['', Validators.required],
        modeVersement: ['', Validators.required],
      })
    });
  }

  nextStep() {
    if (this.form.valid) {
      // Save form data to registration service
      this.registrationDataService.updateRegistrationData(this.form.value);
      console.log('Step 8 data saved:', this.form.value);
      this.router.navigate(['../step-9']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.router.navigate(['../step-7']);
  }
}
