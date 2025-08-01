import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { RegistrationDataService } from '../../../../services/registration-data.service';

@Component({
  selector: 'app-step5-situation-professionnelle',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './step5-situation-professionnelle.component.html',
  styleUrls: ['./step5-situation-professionnelle.component.scss']
})
export class Step5SituationProfessionnelleComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private registrationDataService: RegistrationDataService
  ) {
    this.form = this.fb.group({
      exerceActivitePro: [null, Validators.required],
      domaineActivite: [''],
      profession: [''],
      typeCompteSouhaite: ['', Validators.required],
      // Company fields for PERSONNE_MORALE
      dateCreationEntreprise: [''],
      dateFinExercice: [''],
      codeActivite: [''],
      chiffreAffairesAnnuel: [''],
      nombreSalaries: [''],
      paysActivite: [''],
      // For PROFESSIONNEL
      revenuNetMensuel: ['']
    });
  }

  nextStep() {
    if (this.form.valid) {
      // Save form data to registration service
      this.registrationDataService.updateRegistrationData(this.form.value);
      console.log('Step 5 data saved:', this.form.value);
      this.router.navigate(['../step-6']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.router.navigate(['../step-4']);
  }
}
