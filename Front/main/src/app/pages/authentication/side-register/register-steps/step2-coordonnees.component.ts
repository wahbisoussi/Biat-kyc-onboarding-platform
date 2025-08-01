import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { RegistrationDataService } from '../../../../services/registration-data.service';

@Component({
  selector: 'app-step2-coordonnees',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    DragDropModule
  ],
  templateUrl: './step2-coordonnees.component.html',
  styleUrls: ['./step2-coordonnees.component.scss']
})
export class Step2CoordonneesComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private registrationDataService: RegistrationDataService
  ) {
    this.form = this.fb.group({
      adresse: this.fb.group({
        paysResidence: ['', Validators.required],
        adresseDetaillee: ['', Validators.required],
        gouvernorat: ['', Validators.required],
      }),
      telephoneMobile: ['', [Validators.required, Validators.pattern('^[0-9+\-() ]{8,20}$')]],
      telephoneDomicile: ['', [Validators.pattern('^[0-9+\-() ]{8,20}$')]],
      statutLogement: ['', Validators.required],
    });
  }

  nextStep() {
    if (this.form.valid) {
      // Save form data to registration service
      this.registrationDataService.updateRegistrationData(this.form.value);
      console.log('Step 2 data saved:', this.form.value);
      this.router.navigate(['../step-3']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.router.navigate(['../step-1']);
  }
}
