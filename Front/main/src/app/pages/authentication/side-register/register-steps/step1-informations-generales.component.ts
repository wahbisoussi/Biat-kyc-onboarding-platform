import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatFormField } from "@angular/material/form-field";
import { MatRadioButton, MatRadioGroup } from "@angular/material/radio";
import { MatCheckbox } from "@angular/material/checkbox";

@Component({
  selector: 'app-step1-informations-generales',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  templateUrl: './step1-informations-generales.component.html',
  styleUrls: ['./step1-informations-generales.component.scss']
})
export class Step1InformationsGeneralesComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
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
    });
  }

  nextStep() {
    if (this.form.valid) {
      this.router.navigate(['../step-2']);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
