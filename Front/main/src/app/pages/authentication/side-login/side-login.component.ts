import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MaterialModule } from 'src/app/material.module';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-side-login',
  imports: [RouterModule, MaterialModule, FormsModule, ReactiveFormsModule],
  templateUrl: './side-login.component.html',
})
export class AppSideLoginComponent {
  constructor(private router: Router) {}

  form = new FormGroup({
    uname: new FormControl('', [Validators.required, Validators.minLength(6)]),
    password: new FormControl('', [Validators.required]),
  });

  get f() {
    return this.form.controls;
  }

  submit() {
    // Simulate backend login response
    const fakeUser = {
      id: 1, // Replace with real backend response
      username: this.form.value.uname
    };
    // Store user and userId in localStorage
    localStorage.setItem('user', JSON.stringify(fakeUser));
    localStorage.setItem('userId', String(fakeUser.id));
    // Redirect to /client/{id}
    this.router.navigate(['/client', fakeUser.id]);
  }
}
