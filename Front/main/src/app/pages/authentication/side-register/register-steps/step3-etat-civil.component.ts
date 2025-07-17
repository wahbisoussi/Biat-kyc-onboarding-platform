import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step3-etat-civil',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './step3-etat-civil.component.html',
  styleUrls: ['./step3-etat-civil.component.scss']
})
export class Step3EtatCivilComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      birthDate: ['', Validators.required],
      birthCountry: ['', Validators.required],
      birthCommune: ['', Validators.required],
      nationality: ['', Validators.required],
      secondNationality: [''],
    });
  }

  nextStep() {
    if (this.form.valid) {
      this.router.navigate(['../step-4']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.router.navigate(['../step-2']);
  }
}
