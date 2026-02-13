import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Tarea {
  _id?: string;
  titulo: string;
  descripcion: string;
  fechaLimite: string;
  prioridad: 'Baja' | 'Media' | 'Alta';
  estado: 'Pendiente' | 'En progreso' | 'Completada';
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TareaService {
  private apiUrl = 'http://localhost:3000/api/tareas';

  constructor(private http: HttpClient) { }

  obtenerTareas(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  crearTarea(tarea: Tarea): Observable<any> {
    return this.http.post(this.apiUrl, tarea);
  }
}