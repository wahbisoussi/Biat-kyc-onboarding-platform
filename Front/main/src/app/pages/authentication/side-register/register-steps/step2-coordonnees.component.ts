import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CdkDragDrop } from '@angular/cdk/drag-drop';

interface Country {
  name: string;
  flag: string;
}

@Component({
  selector: 'app-step2-coordonnees',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    DragDropModule
  ],
  templateUrl: './step2-coordonnees.component.html',
  styleUrls: ['./step2-coordonnees.component.scss']
})
export class Step2CoordonneesComponent implements OnInit {
  form: FormGroup;
  countries: Country[] = [];
  selectedCountry: Country | null = null;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      adresse: this.fb.group({
        paysResidence: ['', Validators.required],
        adresseDetaillee: ['', Validators.required],
        gouvernorat: ['', Validators.required],
      }),
      telephoneMobile: ['', [Validators.required, Validators.pattern('^[0-9+\-() ]{8,20}$')]],
      telephoneDomicile: ['', [Validators.pattern('^[0-9+\-() ]{8,20}$')]],
      statutLogement: ['', Validators.required],
    });
  }

  ngOnInit() {
    fetch('https://restcountries.com/v3.1/all')
      .then(res => res.json())
      .then(data => {
        this.countries = data.map((c: any) => ({
          name: c.name.common,
          flag: c.flags && c.flags.png ? c.flags.png : ''
        })).sort((a: Country, b: Country) => a.name.localeCompare(b.name));
      });
  }

  drop(event: CdkDragDrop<Country[]>) {
    const countryName = event.item.element.nativeElement.innerText.trim();
    const country = this.countries.find(c => c.name === countryName);
    this.selectedCountry = country || null;
    this.form.get('adresse.paysResidence')?.setValue(country ? country.name : '');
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
