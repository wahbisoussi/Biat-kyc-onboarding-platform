import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step8-versement-initial',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './step8-versement-initial.component.html',
  styleUrls: ['./step8-versement-initial.component.scss']
})
export class Step8VersementInitialComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      initialDeposit: [''],
    });
  }

  nextStep() {
    this.router.navigate(['../step-9']);
  }

  prevStep() {
    this.router.navigate(['../step-7']);
  }
}
