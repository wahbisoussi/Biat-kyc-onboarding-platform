import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step2-coordonnees',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './step2-coordonnees.component.html',
  styleUrls: ['./step2-coordonnees.component.scss']
})
export class Step2CoordonneesComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      country: ['', Validators.required],
      address: ['', Validators.required],
      governorate: ['', Validators.required],
      mobilePhone: ['', Validators.required],
      homePhone: [''],
      housingStatus: ['', Validators.required],
    });
  }

  nextStep() {
    if (this.form.valid) {
      this.router.navigate(['../step-3']);
    } else {
      this.form.markAllAsTouched();
    }
  }

  prevStep() {
    this.router.navigate(['../step-1']);
  }
}
