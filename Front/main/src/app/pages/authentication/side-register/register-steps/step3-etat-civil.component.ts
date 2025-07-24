import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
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
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './step3-etat-civil.component.html',
  styleUrls: ['./step3-etat-civil.component.scss']
})
export class Step3EtatCivilComponent implements OnInit {
  form: FormGroup;
  countries: string[] = [];

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      dateNaissance: ['', Validators.required],
      paysNaissance: ['', Validators.required],
      communeNaissance: ['', Validators.required],
      nationalite: ['', Validators.required],
      secondeNationalite: [''],
    });
  }

  ngOnInit() {
    fetch('https://restcountries.com/v3.1/all')
      .then(res => res.json())
      .then(data => {
        this.countries = data.map((c: any) => c.name.common).sort();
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
