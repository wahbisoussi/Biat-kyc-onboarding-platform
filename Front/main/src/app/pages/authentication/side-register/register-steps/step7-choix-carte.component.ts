import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RegistrationDataService } from '../../../../services/registration-data.service';

@Component({
  selector: 'app-step7-choix-carte',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCheckboxModule
  ],
  templateUrl: './step7-choix-carte.component.html',
  styleUrls: ['./step7-choix-carte.component.scss']
})
export class Step7ChoixCarteComponent {
  @Output() next = new EventEmitter<void>();
  @Output() prev = new EventEmitter<void>();
  
  form: FormGroup;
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

  constructor(
    private fb: FormBuilder,
    private registrationDataService: RegistrationDataService
  ) {
    this.form = this.fb.group({
      eligibiliteCartes: [[], Validators.required], // Changed to array for multi-selection
    });
  }

  isCardSelected(cardValue: string): boolean {
    const selectedCards = this.form.get('eligibiliteCartes')?.value || [];
    return selectedCards.includes(cardValue);
  }

  toggleCardSelection(cardValue: string) {
    const selectedCards = this.form.get('eligibiliteCartes')?.value || [];
    const index = selectedCards.indexOf(cardValue);
    
    if (index > -1) {
      selectedCards.splice(index, 1);
    } else {
      selectedCards.push(cardValue);
    }
    
    this.form.get('eligibiliteCartes')?.setValue(selectedCards);
  }

  getSelectedCards() {
    const selectedValues = this.form.get('eligibiliteCartes')?.value || [];
    return this.availableCards.filter(card => selectedValues.includes(card.value));
  }

  nextStep() {
    if (this.form.valid) {
      // Save form data to registration service
      this.registrationDataService.updateRegistrationData(this.form.value);
      console.log('Step 7 data saved:', this.form.value);
      this.next.emit();
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.prev.emit();
  }
}
