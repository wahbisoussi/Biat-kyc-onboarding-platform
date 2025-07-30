import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistrationDataService {
  private registrationData = new BehaviorSubject<any>({});

  constructor() {}

  // Update registration data
  updateRegistrationData(data: any) {
    const currentData = this.registrationData.value;
    this.registrationData.next({ ...currentData, ...data });
  }

  // Get current registration data
  getRegistrationData() {
    return this.registrationData.value;
  }

  // Clear registration data
  clearRegistrationData() {
    this.registrationData.next({});
  }

  // Get registration data as observable
  getRegistrationDataObservable() {
    return this.registrationData.asObservable();
  }
} 