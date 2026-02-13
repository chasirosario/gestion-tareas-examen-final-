import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TareaService } from '../../services/tarea';

@Component({
  selector: 'app-registro-tarea',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro-tarea.html',
  styles: [`
    .form-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background: #f9f9f9;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    h2 {
      color: #333;
      margin-bottom: 20px;
      text-align: center;
    }

    .form-group {
      margin-bottom: 15px;
    }

    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
      color: #555;
    }

    .form-control {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      transition: border-color 0.3s;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0,123,255,0.25);
    }

    .is-invalid {
      border-color: #dc3545;
    }

    .error {
      color: #dc3545;
      font-size: 12px;
      margin-top: 5px;
    }

    .btn-submit {
      background-color: #007bff;
      color: white;
      padding: 12px 20px;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      cursor: pointer;
      width: 100%;
      font-weight: bold;
      transition: background-color 0.3s;
    }

    .btn-submit:hover {
      background-color: #0056b3;
    }

    .btn-submit:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }
  `]
})
export class RegistroTareaComponent implements OnInit {
  tareaForm!: FormGroup;
  enviado = false;

  constructor(
    private fb: FormBuilder,
    private tareaService: TareaService
  ) {}

  ngOnInit(): void {
    this.tareaForm = this.fb.group({
      titulo: ['', Validators.required],
      descripcion: ['', Validators.required],
      fechaLimite: ['', Validators.required],
      prioridad: ['', Validators.required],
      estado: ['Pendiente', Validators.required]
    });
  }

  get f() {
    return this.tareaForm.controls;
  }

  onSubmit(): void {
    this.enviado = true;

    if (this.tareaForm.invalid) {
      return;
    }

    this.tareaService.crearTarea(this.tareaForm.value).subscribe({
      next: (response) => {
        console.log('Tarea creada:', response);
        alert(' Tarea registrada exitosamente');
        this.tareaForm.reset({ estado: 'Pendiente' });
        this.enviado = false;
      },
      error: (error) => {
        console.error(' Error:', error);
        alert(' Error al registrar la tarea. Verifica que el backend esté corriendo.');
      }
    });
  }
}