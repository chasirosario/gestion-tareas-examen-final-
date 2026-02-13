import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RegistroTareaComponent } from './components/registro-tarea/registro-tarea';
import { ListadoTareasComponent } from './components/listado-tareas/listado-tareas';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HttpClientModule,
    RegistroTareaComponent,
    ListadoTareasComponent
  ],
  template: `
    <main>
    <h1>{{ title }}</h1>
    <app-registro-tarea ngSkipHydration></app-registro-tarea>
    <app-listado-tareas></app-listado-tareas>
  </main>
  <router-outlet></router-outlet>
  `,
  styles: [`
    main {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: 'Arial', sans-serif;
    }
    h1 {
      color: #333;
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 10px;
      border-bottom: 2px solid #007bff;
    }
  `]
})
export class App {
  title = 'Gestión de Tareas';
}