import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step7-choix-carte',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule
  ],
  templateUrl: './step7-choix-carte.component.html',
  styleUrls: ['./step7-choix-carte.component.scss']
})
export class Step7ChoixCarteComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      // Add card choice fields as needed
    });
  }

  nextStep() {
    this.router.navigate(['../step-8']);
  }

  prevStep() {
    this.router.navigate(['../step-6']);
  }
}
