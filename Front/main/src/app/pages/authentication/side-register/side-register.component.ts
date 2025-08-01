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
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../config';
import { RegistrationDataService } from '../../../services/registration-data.service';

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

  availableCards = [
    { 
      label: 'Visa', 
      value: 'VISA',
      image: 'assets/images/cartes/visa.png',
      description: 'Carte Visa acceptée partout dans le monde'
    },
    { 
      label: 'Mastercard', 
      value: 'MASTERCARD',
      image: 'assets/images/cartes/mastercard.png',
      description: 'Carte Mastercard avec avantages exclusifs'
    },
    { 
      label: 'American Express', 
      value: 'AMEX',
      image: 'assets/images/cartes/amex.png',
      description: 'Carte American Express premium'
    }
  ];

  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private http: HttpClient,
    private registrationDataService: RegistrationDataService
  ) {
    this.registerForm = this.fb.group({
      // I. Informations générales - Updated field names to match backend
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

      // II. Coordonnées
      telephoneMobile: ['', Validators.required],
      telephoneDomicile: [''],
      statutLogement: ['', Validators.required],

      // III. Etat civil
      dateNaissance: ['', Validators.required],
      paysNaissance: ['', Validators.required],
      communeNaissance: ['', Validators.required],
      nationalite: ['', Validators.required],
      secondeNationalite: [''],

      // IV. Situation familiale
      situationFamiliale: ['', Validators.required],

      // V. Situation professionnelle
      exerceActivitePro: [null, Validators.required],
      domaineActivite: [''],
      profession: [''],
      typeCompteSouhaite: ['', Validators.required],
      revenuNetMensuel: [''],

      // VI. Alimentation du compte
      methodesAlimentationCompte: [[], Validators.required],
      servicesSouhaites: [[], Validators.required],

      // VII. Choix de carte
      eligibiliteCartes: [[], Validators.required],

      // VIII. Versement initial
      versementInitial: [''],

      // IX. Récapitulatif
      signatureNom: ['', Validators.required],
      certifyInfo: [false, Validators.requiredTrue]
    });
  }

  isCardSelected(cardValue: string): boolean {
    const selectedCards = this.registerForm.get('eligibiliteCartes')?.value || [];
    return selectedCards.includes(cardValue);
  }

  toggleCardSelection(cardValue: string) {
    const selectedCards = this.registerForm.get('eligibiliteCartes')?.value || [];
    const index = selectedCards.indexOf(cardValue);
    
    if (index > -1) {
      selectedCards.splice(index, 1);
    } else {
      selectedCards.push(cardValue);
    }
    
    this.registerForm.get('eligibiliteCartes')?.setValue(selectedCards);
  }

  getSelectedCards() {
    const selectedValues = this.registerForm.get('eligibiliteCartes')?.value || [];
    return this.availableCards.filter(card => selectedValues.includes(card.value));
  }

  nextStep() {
    if (this.currentStep < this.steps.length - 1) {
      // Validate current step before proceeding
      const controls = this.getStepControls(this.currentStep);
      if (controls.every(ctrl => this.registerForm.get(ctrl)?.valid)) {
        // Save current step data to registration service
        const stepData = this.getStepData(this.currentStep);
        this.registrationDataService.updateRegistrationData(stepData);
        console.log(`Step ${this.currentStep + 1} data saved:`, stepData);
        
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
      // Save final step data
      const finalStepData = this.getStepData(this.currentStep);
      this.registrationDataService.updateRegistrationData(finalStepData);
      
      // Get complete registration data
      const registrationData = this.registrationDataService.getRegistrationData();
      
      console.log('Sending registration data to backend:', registrationData);
      
      // Submit to backend
      this.http.post(`${environment.apiUrl}/api/auth/register`, registrationData)
        .subscribe({
          next: (response: any) => {
            if (response.success) {
              // Store the registration data including email
              localStorage.setItem('registrationData', JSON.stringify(registrationData));
              
              // Redirect to verification page
              const email = response.email || registrationData.email;
              this.router.navigate(['/authentication/verify'], { 
                queryParams: { email: email } 
              });
            } else {
              alert(response.message || 'Erreur lors de l\'inscription');
            }
          },
          error: (error) => {
            console.error('Registration error:', error);
            alert('Erreur lors de l\'inscription. Veuillez réessayer.');
          }
        });
    } else {
      // Mark all as touched to show errors
      Object.values(this.registerForm.controls).forEach(ctrl => ctrl.markAsTouched());
    }
  }

  // Helper: Get form controls for each step
  getStepControls(step: number): string[] {
    switch (step) {
      case 0: return [
        'civilite', 'nom', 'prenom', 'nomJeuneFille', 'email', 'confirmationEmail',
        'clientBiat', 'codeClient', 'demandeCreditImmediate', 'signatureConfidentialite'
      ];
      case 1: return [
        'telephoneMobile', 'telephoneDomicile', 'statutLogement'
      ];
      case 2: return [
        'dateNaissance', 'paysNaissance', 'communeNaissance', 'nationalite', 'secondeNationalite'
      ];
      case 3: return ['situationFamiliale'];
      case 4: return [
        'exerceActivitePro', 'domaineActivite', 'profession', 'typeCompteSouhaite', 'revenuNetMensuel'
      ];
      case 5: return [
        'methodesAlimentationCompte', 'servicesSouhaites'
      ];
      case 6: return ['eligibiliteCartes'];
      case 7: return ['versementInitial'];
      case 8: return ['signatureNom', 'certifyInfo'];
      default: return [];
    }
  }

  // Helper: Get step data for registration service
  getStepData(step: number): any {
    const stepData: any = {};
    const controls = this.getStepControls(step);
    
    controls.forEach(controlName => {
      const control = this.registerForm.get(controlName);
      if (control) {
        stepData[controlName] = control.value;
      }
    });
    
    return stepData;
  }

  // Helper: Handle method changes
  onMethodChange(event: any, method: string) {
    const currentMethods = this.registerForm.get('methodesAlimentationCompte')?.value || [];
    if (event.checked) {
      if (!currentMethods.includes(method)) {
        currentMethods.push(method);
      }
    } else {
      const index = currentMethods.indexOf(method);
      if (index > -1) {
        currentMethods.splice(index, 1);
      }
    }
    this.registerForm.get('methodesAlimentationCompte')?.setValue(currentMethods);
  }

  // Helper: Handle service changes
  onServiceChange(event: any, service: string) {
    const currentServices = this.registerForm.get('servicesSouhaites')?.value || [];
    if (event.checked) {
      if (!currentServices.includes(service)) {
        currentServices.push(service);
      }
    } else {
      const index = currentServices.indexOf(service);
      if (index > -1) {
        currentServices.splice(index, 1);
      }
    }
    this.registerForm.get('servicesSouhaites')?.setValue(currentServices);
  }
}
