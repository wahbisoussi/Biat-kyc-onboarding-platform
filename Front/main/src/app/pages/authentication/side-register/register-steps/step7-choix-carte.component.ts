import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step7-choix-carte',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './step7-choix-carte.component.html',
  styleUrls: ['./step7-choix-carte.component.scss']
})
export class Step7ChoixCarteComponent {
  form: FormGroup;
  cartes = [
    { label: 'Visa', value: 'VISA' },
    { label: 'Mastercard', value: 'MASTERCARD' },
    { label: 'Amex', value: 'AMEX' },
    { label: 'Autre', value: 'AUTRE' }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      carteChoisie: ['', Validators.required],
    });
  }

  nextStep() {
    this.router.navigate(['../step-8']);
  }

  prevStep() {
    this.router.navigate(['../step-6']);
  }
}
