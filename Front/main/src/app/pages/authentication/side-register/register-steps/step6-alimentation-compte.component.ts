import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step6-alimentation-compte',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  templateUrl: './step6-alimentation-compte.component.html',
  styleUrls: ['./step6-alimentation-compte.component.scss']
})
export class Step6AlimentationCompteComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      fundingRevenus: [false],
      fundingVirements: [false],
      fundingAutres: [false],
      servicePrelevements: [false],
      serviceCreditConso: [false],
      serviceCreditImmo: [false],
      serviceVirements: [false],
      serviceEpargne: [false],
    });
  }

  nextStep() {
    this.router.navigate(['../step-7']);
  }

  prevStep() {
    this.router.navigate(['../step-5']);
  }
}
