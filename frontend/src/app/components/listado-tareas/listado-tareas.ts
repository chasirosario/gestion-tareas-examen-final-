import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TareaService, Tarea } from '../../services/tarea';

@Component({
  selector: 'app-listado-tareas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado-tareas.html',
  styles: [`
    .listado-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    h2 {
      color: #333;
      margin-bottom: 20px;
      text-align: center;
    }

    .tarea-card {
      background: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 15px;
      margin-bottom: 15px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .tarea-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .titulo {
      margin: 0;
      color: #007bff;
      font-size: 18px;
    }

    .prioridad {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: bold;
      color: white;
    }

    .prioridad.Alta {
      background-color: #dc3545;
    }

    .prioridad.Media {
      background-color: #ffc107;
      color: #333;
    }

    .prioridad.Baja {
      background-color: #28a745;
    }

    .descripcion {
      color: #666;
      margin-bottom: 10px;
      line-height: 1.5;
    }

    .tarea-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #999;
    }

    .estado {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: bold;
    }

    .estado.Pendiente {
      background-color: #ffc107;
      color: #333;
    }

    .estado.En.progreso {
      background-color: #17a2b8;
      color: white;
    }

    .estado.Completada {
      background-color: #28a745;
      color: white;
    }

    .loading {
      text-align: center;
      padding: 20px;
      color: #666;
    }

    .error {
      color: #dc3545;
      text-align: center;
      padding: 20px;
    }

    .sin-tareas {
      text-align: center;
      padding: 40px;
      color: #999;
      font-style: italic;
    }
  `]
})
export class ListadoTareasComponent implements OnInit {
  tareas: Tarea[] = [];
  cargando = false;
  error = '';

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
    this.cargarTareas();
  }

  cargarTareas(): void {
    this.cargando = true;
    this.error = '';
    
    this.tareaService.obtenerTareas().subscribe({
      next: (response) => {
        this.tareas = response.data || [];
        this.cargando = false;
        console.log(' Tareas cargadas:', this.tareas);
      },
      error: (error) => {
        console.error(' Error:', error);
        this.error = 'Error al cargar las tareas. Verifica que el backend esté corriendo.';
        this.cargando = false;
      }
    });
  }

  //  MÉTODO PARA LAS PRUEBAS
  filtrarPorPrioridad(prioridad: string): any[] {
    if (!this.tareas) return [];
    return this.tareas.filter(tarea => tarea.prioridad === prioridad);
  }
}