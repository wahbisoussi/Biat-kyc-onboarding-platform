import { Component, ElementRef, ViewChild, AfterViewInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../config';
import { RegistrationDataService } from '../../../../services/registration-data.service';

@Component({
  selector: 'app-step9-recapitulatif',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './step9-recapitulatif.component.html',
  styleUrls: ['./step9-recapitulatif.component.scss']
})
export class Step9RecapitulatifComponent implements AfterViewInit {
  @Output() next = new EventEmitter<void>();
  @Output() prev = new EventEmitter<void>();
  
  form: FormGroup;
  moyens = [
    { label: 'SMS', value: 'SMS' },
    { label: 'Courrier', value: 'COURRIER' },
    { label: 'Appel', value: 'APPEL' },
    { label: 'Sur place', value: 'SUR_PLACE' }
  ];
  @ViewChild('signatureCanvas', { static: false }) signatureCanvas!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  private drawing = false;
  private lastX = 0;
  private lastY = 0;

  constructor(
    private fb: FormBuilder, 
    private router: Router, 
    private http: HttpClient,
    private registrationDataService: RegistrationDataService
  ) {
    this.form = this.fb.group({
      moyenValidation: ['', Validators.required],
      signatureNom: ['', Validators.required], // renamed from signatureElectronique
      certifyInfo: [false, Validators.requiredTrue],
      signature: [''] // base64 string
    });
  }

  ngAfterViewInit() {
    if (this.signatureCanvas) {
      this.ctx = this.signatureCanvas.nativeElement.getContext('2d')!;
      this.ctx.strokeStyle = '#222';
      this.ctx.lineWidth = 2;
      this.addCanvasListeners();
    }
  }

  addCanvasListeners() {
    const canvas = this.signatureCanvas.nativeElement;
    canvas.addEventListener('mousedown', this.startDraw);
    canvas.addEventListener('mousemove', this.draw);
    canvas.addEventListener('mouseup', this.endDraw);
    canvas.addEventListener('mouseleave', this.endDraw);
    canvas.addEventListener('touchstart', this.startDraw);
    canvas.addEventListener('touchmove', this.draw);
    canvas.addEventListener('touchend', this.endDraw);
  }

  startDraw = (e: MouseEvent | TouchEvent) => {
    this.drawing = true;
    const { x, y } = this.getXY(e);
    this.lastX = x;
    this.lastY = y;
  };

  draw = (e: MouseEvent | TouchEvent) => {
    if (!this.drawing) return;
    e.preventDefault();
    const { x, y } = this.getXY(e);
    this.ctx.beginPath();
    this.ctx.moveTo(this.lastX, this.lastY);
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
    this.lastX = x;
    this.lastY = y;
  };

  endDraw = (e: MouseEvent | TouchEvent) => {
    this.drawing = false;
    this.saveSignature();
  };

  getXY(e: MouseEvent | TouchEvent) {
    const rect = this.signatureCanvas.nativeElement.getBoundingClientRect();
    let x = 0, y = 0;
    if (e instanceof MouseEvent) {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    } else if (e.touches && e.touches.length > 0) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    }
    return { x, y };
  }

  clearSignature() {
    this.ctx.clearRect(0, 0, this.signatureCanvas.nativeElement.width, this.signatureCanvas.nativeElement.height);
    this.form.get('signature')?.setValue('');
  }

  saveSignature() {
    const dataUrl = this.signatureCanvas.nativeElement.toDataURL('image/png');
    this.form.get('signature')?.setValue(dataUrl);
  }

  prevStep() {
    this.prev.emit();
  }

  finalize() {
    if (this.form.valid) {
      // Get the complete registration data from the parent component
      const registrationData = this.getCompleteRegistrationData();
      
      // Add the step9 data to the registration data
      const finalData = {
        ...registrationData,
        moyenValidation: this.form.value.moyenValidation,
        signatureNom: this.form.value.signatureNom,
        signature: this.form.value.signature
      };

      // Submit to backend
      this.http.post(`${environment.apiUrl}/api/auth/register`, finalData)
        .subscribe({
                  next: (response: any) => {
          if (response.success) {
            // Store client ID and email for later use
            localStorage.setItem('clientId', response.clientId);
            
            // Store the registration data including email
            const registrationData = this.registrationDataService.getRegistrationData();
            localStorage.setItem('registrationData', JSON.stringify(registrationData));
            
            // Redirect to verification page (email will be pre-filled but user can change it)
            const email = registrationData.email;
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
      this.form.markAllAsTouched();
    }
  }

  private getCompleteRegistrationData() {
    // Get data from the registration service
    const registrationData = this.registrationDataService.getRegistrationData();
    
    // Map form data to backend entity structure
    return {
      // I. Informations générales
      civilite: registrationData.civility,
      nom: registrationData.lastName,
      prenom: registrationData.firstName,
      nomJeuneFille: registrationData.maidenName,
             email: registrationData.email,
       confirmationEmail: registrationData.emailConfirm,
       motDePasse: '', // Will be set by user after verification
      clientBiat: registrationData.isBiatClient === 'true',
      codeClient: registrationData.clientCode,
      demandeCreditImmediate: registrationData.creditRequest === 'true',
      signatureConfidentialite: registrationData.confidentialityAgreement,

      // II. Coordonnées
      paysResidence: registrationData.country,
      adresse: registrationData.address,
      gouvernorat: registrationData.governorate,
      telephoneMobile: registrationData.mobilePhone,
      telephoneDomicile: registrationData.homePhone,
      statutLogement: registrationData.housingStatus,

      // III. Etat civil
      dateNaissance: registrationData.birthDate,
      paysNaissance: registrationData.birthCountry,
      communeNaissance: registrationData.birthCommune,
      nationalite: registrationData.nationality,
      secondeNationalite: registrationData.secondNationality,

      // IV. Situation familiale
      situationFamiliale: registrationData.maritalStatus,

      // V. Situation professionnelle
      exerceActivitePro: registrationData.hasJob === 'true',
      domaineActivite: registrationData.jobField,
      profession: registrationData.profession,
      typeCompteSouhaite: registrationData.accountType,
      revenuNetMensuel: registrationData.monthlyIncome ? parseFloat(registrationData.monthlyIncome) : null,

      // VI. Alimentation du compte
      methodesAlimentationCompte: this.getAlimentationMethods(registrationData),
      servicesSouhaites: this.getServicesSouhaites(registrationData),

      // VII. Choix de carte
      eligibiliteCartes: registrationData.eligibiliteCartes || [],

      // VIII. Versement initial
      versementInitial: registrationData.initialDeposit ? parseFloat(registrationData.initialDeposit) : null,
    };
  }

  private getAlimentationMethods(formData: any): string[] {
    const methods = [];
    if (formData.fundingRevenus) methods.push('REVENUS');
    if (formData.fundingVirements) methods.push('VIREMENTS');
    if (formData.fundingAutres) methods.push('AUTRES');
    return methods;
  }

  private getServicesSouhaites(formData: any): string[] {
    const services = [];
    if (formData.servicePrelevements) services.push('PRELEVEMENTS');
    if (formData.serviceCreditConso) services.push('CREDIT_CONSO');
    if (formData.serviceCreditImmo) services.push('CREDIT_IMMO');
    if (formData.serviceVirements) services.push('VIREMENTS');
    if (formData.serviceEpargne) services.push('EPARGNE');
    return services;
  }
}
