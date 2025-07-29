import { Component, ElementRef, ViewChild, AfterViewInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step9-recapitulatif',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './step9-recapitulatif.component.html',
  styleUrls: ['./step9-recapitulatif.component.scss']
})
export class Step9RecapitulatifComponent implements AfterViewInit {
  @Output() next = new EventEmitter<void>();
  @Output() prev = new EventEmitter<void>();
  
  form: FormGroup;
  moyens = [
    { label: 'SMS', value: 'SMS' },
    { label: 'Courrier', value: 'COURRIER' },
    { label: 'Appel', value: 'APPEL' },
    { label: 'Sur place', value: 'SUR_PLACE' }
  ];
  @ViewChild('signatureCanvas', { static: false }) signatureCanvas!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  private drawing = false;
  private lastX = 0;
  private lastY = 0;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      moyenValidation: ['', Validators.required],
      signatureNom: ['', Validators.required], // renamed from signatureElectronique
      certifyInfo: [false, Validators.requiredTrue],
      signature: [''] // base64 string
    });
  }

  ngAfterViewInit() {
    if (this.signatureCanvas) {
      this.ctx = this.signatureCanvas.nativeElement.getContext('2d')!;
      this.ctx.strokeStyle = '#222';
      this.ctx.lineWidth = 2;
      this.addCanvasListeners();
    }
  }

  addCanvasListeners() {
    const canvas = this.signatureCanvas.nativeElement;
    canvas.addEventListener('mousedown', this.startDraw);
    canvas.addEventListener('mousemove', this.draw);
    canvas.addEventListener('mouseup', this.endDraw);
    canvas.addEventListener('mouseleave', this.endDraw);
    canvas.addEventListener('touchstart', this.startDraw);
    canvas.addEventListener('touchmove', this.draw);
    canvas.addEventListener('touchend', this.endDraw);
  }

  startDraw = (e: MouseEvent | TouchEvent) => {
    this.drawing = true;
    const { x, y } = this.getXY(e);
    this.lastX = x;
    this.lastY = y;
  };

  draw = (e: MouseEvent | TouchEvent) => {
    if (!this.drawing) return;
    e.preventDefault();
    const { x, y } = this.getXY(e);
    this.ctx.beginPath();
    this.ctx.moveTo(this.lastX, this.lastY);
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
    this.lastX = x;
    this.lastY = y;
  };

  endDraw = (e: MouseEvent | TouchEvent) => {
    this.drawing = false;
    this.saveSignature();
  };

  getXY(e: MouseEvent | TouchEvent) {
    const rect = this.signatureCanvas.nativeElement.getBoundingClientRect();
    let x = 0, y = 0;
    if (e instanceof MouseEvent) {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    } else if (e.touches && e.touches.length > 0) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    }
    return { x, y };
  }

  clearSignature() {
    this.ctx.clearRect(0, 0, this.signatureCanvas.nativeElement.width, this.signatureCanvas.nativeElement.height);
    this.form.get('signature')?.setValue('');
  }

  saveSignature() {
    const dataUrl = this.signatureCanvas.nativeElement.toDataURL('image/png');
    this.form.get('signature')?.setValue(dataUrl);
  }

  prevStep() {
    this.prev.emit();
  }

  finalize() {
    if (this.form.valid) {
      // Submit logic here, including this.form.value.signature (base64)
      console.log('Registration data:', this.form.value);
      
      // Redirect to verification page
      this.router.navigate(['/authentication/verify']);
    } else {
      this.form.markAllAsTouched();
    }
  }
}
