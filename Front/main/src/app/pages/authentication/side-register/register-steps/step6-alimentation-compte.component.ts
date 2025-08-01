import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { RegistrationDataService } from '../../../../services/registration-data.service';

@Component({
  selector: 'app-step6-alimentation-compte',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  templateUrl: './step6-alimentation-compte.component.html',
  styleUrls: ['./step6-alimentation-compte.component.scss']
})
export class Step6AlimentationCompteComponent {
  form: FormGroup;

  methodes = [
    { label: 'Domiciliation de revenus/salaires', value: 'DOMICILIATION' },
    { label: 'Virements externes', value: 'VIREMENT_EXTERNE' },
    { label: 'Autres', value: 'AUTRES' }
  ];
  services = [
    { label: 'Prélèvements', value: 'PRELEVEMENTS' },
    { label: 'Crédit consommation', value: 'CREDIT_CONSO' },
    { label: 'Crédit immobilier', value: 'CREDIT_IMMO' },
    { label: 'Virements', value: 'VIREMENTS' },
    { label: 'Epargne', value: 'EPARGNE' }
  ];

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private registrationDataService: RegistrationDataService
  ) {
    this.form = this.fb.group({
      methodesAlimentationCompte: this.fb.array([], Validators.required),
      servicesSouhaites: this.fb.array([], Validators.required),
    });
  }

  onCheckboxChange(e: any, controlName: string) {
    const arr: FormArray = this.form.get(controlName) as FormArray;
    if (e.target.checked) {
      arr.push(this.fb.control(e.target.value));
    } else {
      const idx = arr.value.indexOf(e.target.value);
      if (idx !== -1) arr.removeAt(idx);
    }
  }

  nextStep() {
    if (this.form.valid) {
      // Save form data to registration service
      this.registrationDataService.updateRegistrationData(this.form.value);
      console.log('Step 6 data saved:', this.form.value);
      this.router.navigate(['../step-7']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.router.navigate(['../step-5']);
  }
}
