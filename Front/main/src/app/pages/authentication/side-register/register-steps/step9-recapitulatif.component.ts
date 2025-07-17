import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step9-recapitulatif',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  templateUrl: './step9-recapitulatif.component.html',
  styleUrls: ['./step9-recapitulatif.component.scss']
})
export class Step9RecapitulatifComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      validationMethod: [''],
      certifyInfo: [false, Validators.requiredTrue],
    });
  }

  prevStep() {
    this.router.navigate(['../step-8']);
  }

  finalize() {
    if (this.form.valid) {
      // Submit logic here
      alert('Inscription finalisée !');
    } else {
      this.form.markAllAsTouched();
    }
  }
}
