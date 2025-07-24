import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step4-situation-familiale',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatRadioModule,
    MatButtonModule
  ],
  templateUrl: './step4-situation-familiale.component.html',
  styleUrls: ['./step4-situation-familiale.component.scss']
})
export class Step4SituationFamilialeComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      situationFamiliale: ['', Validators.required],
    });
  }

  nextStep() {
    if (this.form.valid) {
      this.router.navigate(['../step-5']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.router.navigate(['../step-3']);
  }
}
