import { Component, inject, Input, input, output, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-modal',
  imports: [DialogModule, ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
})
export class Modal {
  @Input() visible!: boolean;
  public conferencia = input<any>(null);
  readonly visibleChange  = output<boolean>(); 
  readonly registroExitoso   = output<any>(); 
  
  private fb =  inject(FormBuilder);

  registroForm: FormGroup;

  constructor() {
    this.registroForm = this.fb.group({
      nombre: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
    });
  }

  cerrar() {
    this.visibleChange.emit(false);
    this.registroForm.reset();
  }

  registrar() {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    if (this.registroForm.valid) {
      const data = {
        ...this.registroForm.value,
        conferencia: this.conferencia,
      };
      this.registroExitoso.emit(data);
    }
  }
}
