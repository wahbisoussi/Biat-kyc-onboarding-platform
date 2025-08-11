// ban-reason-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent } from '@angular/material/dialog';
import { FormControl, Validators } from '@angular/forms';
import { MaterialModule } from "src/app/material.module";
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ban-reason-dialog',
  template: `
    <h2 mat-dialog-title>Ban Client</h2>
    <mat-dialog-content>
      <p>You are about to ban {{ data.clientName }}.</p>
      <mat-form-field appearance="fill" class="w-full">
        <mat-label>Reason for ban</mat-label>
        <textarea matInput [formControl]="reasonControl" required></textarea>
        <mat-error *ngIf="reasonControl.hasError('required')">
          Reason is required
        </mat-error>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="warn" 
              [disabled]="reasonControl.invalid"
              [mat-dialog-close]="reasonControl.value">
        Confirm Ban
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .w-full { width: 100%; }
  `],
  imports: [MatDialogContent, MaterialModule, ReactiveFormsModule]
})


export class BanReasonDialogComponent {
  reasonControl = new FormControl('', Validators.required);

  constructor(
    public dialogRef: MatDialogRef<BanReasonDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { clientName: string }
  ) {}

}