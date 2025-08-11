// ban-reason-dialog.component.ts
import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent, MatDialogActions, MatDialogTitle } from '@angular/material/dialog';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-ban-reason-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogContent,
    MatDialogActions,
    MatDialogTitle,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule
  ],
  template: `
    <h2 mat-dialog-title>Ban Client</h2>
    <mat-dialog-content>
      <p>You are about to ban {{ data.clientName }}.</p>
      <mat-form-field appearance="fill" class="w-full">
        <mat-label>Reason for ban</mat-label>
        <textarea matInput [formControl]="reasonControl" required></textarea>
        @if (reasonControl.hasError('required')) {
          <mat-error>Reason is required</mat-error>
        }
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button 
              color="warn" 
              [disabled]="reasonControl.invalid"
              mat-dialog-close
              (click)="confirmBan()">
        Confirm Ban
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .w-full { width: 100%; }
  `]
})
export class BanReasonDialogComponent {
  reasonControl = new FormControl('', Validators.required);

  constructor(
    public dialogRef: MatDialogRef<BanReasonDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { clientName: string }
  ) {}

  confirmBan() {
    if (this.reasonControl.valid) {
      this.dialogRef.close(this.reasonControl.value);
    }
  }
}