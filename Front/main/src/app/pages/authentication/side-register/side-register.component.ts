import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCard } from "@angular/material/card";
import { MatOption } from "@angular/material/core";

@Component({
  selector: 'app-side-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatCheckboxModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCard,
    MatOption
  ],
  templateUrl: './side-register.component.html',
  styleUrls: ['./side-register.component.scss']
})
export class SideRegisterComponent {
  steps = [
    { shortTitle: 'Informations générales' },
    { shortTitle: 'Coordonnées' },
    { shortTitle: 'Etat civil' },
    { shortTitle: 'Situation familiale' },
    { shortTitle: 'Situation professionnelle' },
    { shortTitle: 'Alimentation du compte' },
    { shortTitle: 'Choix de carte' },
    { shortTitle: 'Versement initial' },
    { shortTitle: 'Récapitulatif' }
  ];
  currentStep = 0;

  registerForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      // I. Informations générales
      civility: ['', Validators.required],
      lastName: ['', Validators.required],
      firstName: ['', Validators.required],
      maidenName: [''],
      email: ['', [Validators.required, Validators.email]],
      emailConfirm: ['', [Validators.required, Validators.email]],
      isBiatClient: ['', Validators.required],
      clientCode: [''],
      creditRequest: ['', Validators.required],
      confidentialityAgreement: [false, Validators.requiredTrue],

      // II. Coordonnées
      country: ['', Validators.required],
      address: ['', Validators.required],
      governorate: ['', Validators.required],
      mobilePhone: ['', Validators.required],
      homePhone: [''],
      housingStatus: ['', Validators.required],

      // III. Etat civil
      birthDate: ['', Validators.required],
      birthCountry: ['', Validators.required],
      birthCommune: ['', Validators.required],
      nationality: ['', Validators.required],
      secondNationality: [''],

      // IV. Situation familiale
      maritalStatus: ['', Validators.required],

      // V. Situation professionnelle
      hasJob: ['', Validators.required],
      jobField: [''],
      profession: [''],
      accountType: ['', Validators.required],
      companyCreationDate: [''],
      companyEndDate: [''],
      activityCode: [''],
      annualRevenue: [''],
      employeeCount: [''],
      activityCountry: [''],
      monthlyIncome: [''],

      // VI. Alimentation du compte
      fundingRevenus: [false],
      fundingVirements: [false],
      fundingAutres: [false],
      servicePrelevements: [false],
      serviceCreditConso: [false],
      serviceCreditImmo: [false],
      serviceVirements: [false],
      serviceEpargne: [false],

      // VII. Choix de carte
      // (Handled visually, add fields as needed)

      // VIII. Versement initial
      initialDeposit: [''],

      // IX. Récapitulatif
      validationMethod: [''],
      certifyInfo: [false, Validators.requiredTrue]
    });
  }

  nextStep() {
    if (this.currentStep < this.steps.length - 1) {
      // Validate current step before proceeding
      const controls = this.getStepControls(this.currentStep);
      if (controls.every(ctrl => this.registerForm.get(ctrl)?.valid)) {
        this.currentStep++;
      } else {
        controls.forEach(ctrl => this.registerForm.get(ctrl)?.markAsTouched());
      }
    }
  }

  prevStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  onSubmit() {
    if (this.registerForm.valid) {
      // Submit logic here
      alert('Registration submitted!');
    } else {
      // Mark all as touched to show errors
      Object.values(this.registerForm.controls).forEach(ctrl => ctrl.markAsTouched());
    }
  }

  // Helper: Get form controls for each step
  getStepControls(step: number): string[] {
    switch (step) {
      case 0: return [
        'civility', 'lastName', 'firstName', 'maidenName', 'email', 'emailConfirm',
        'isBiatClient', 'clientCode', 'creditRequest', 'confidentialityAgreement'
      ];
      case 1: return [
        'country', 'address', 'governorate', 'mobilePhone', 'homePhone', 'housingStatus'
      ];
      case 2: return [
        'birthDate', 'birthCountry', 'birthCommune', 'nationality', 'secondNationality'
      ];
      case 3: return ['maritalStatus'];
      case 4: return [
        'hasJob', 'jobField', 'profession', 'accountType', 'companyCreationDate',
        'companyEndDate', 'activityCode', 'annualRevenue', 'employeeCount',
        'activityCountry', 'monthlyIncome'
      ];
      case 5: return [
        'fundingRevenus', 'fundingVirements', 'fundingAutres',
        'servicePrelevements', 'serviceCreditConso', 'serviceCreditImmo',
        'serviceVirements', 'serviceEpargne'
      ];
      case 6: return []; // Add card choice fields if needed
      case 7: return ['initialDeposit'];
      case 8: return ['validationMethod', 'certifyInfo'];
      default: return [];
    }
  }
}
