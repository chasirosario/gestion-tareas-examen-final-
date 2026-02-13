import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TareaService, Tarea } from './tarea';

describe('TareaService', () => {
  let service: TareaService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TareaService]
    });
    service = TestBed.inject(TareaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crear una tarea y retornar los datos correctamente', () => {
    // ARRANGE
    const tareaMock: Tarea = {
      titulo: 'Tarea de prueba',
      descripcion: 'Descripción de prueba',
      fechaLimite: '2026-12-31',
      prioridad: 'Alta',
      estado: 'Pendiente'
    };

    const respuestaMock = {
      success: true,
      data: { 
        ...tareaMock, 
        _id: '123', 
        createdAt: new Date().toISOString(), 
        updatedAt: new Date().toISOString() 
      }
    };

    // ACT
    service.crearTarea(tareaMock).subscribe((respuesta) => {
      // ASSERT
      expect(respuesta.data.titulo).toEqual('Tarea de prueba');
      expect(respuesta.success).toBe(true);
    });

    // Simular la petición HTTP
    const req = httpMock.expectOne('http://localhost:3000/api/tareas');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.titulo).toEqual(tareaMock.titulo);
    expect(req.request.body.descripcion).toEqual(tareaMock.descripcion);
    expect(req.request.body.fechaLimite).toEqual(tareaMock.fechaLimite);
    expect(req.request.body.prioridad).toEqual(tareaMock.prioridad);
    expect(req.request.body.estado).toEqual(tareaMock.estado);
    req.flush(respuestaMock);
  });

  it('debe obtener las tareas correctamente', () => {
    // ARRANGE
    const tareasMock = {
      success: true,
      count: 2,
      data: [
        {
          _id: '1',
          titulo: 'Tarea 1',
          descripcion: 'Descripción 1',
          fechaLimite: '2026-12-31',
          prioridad: 'Alta',
          estado: 'Pendiente',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          _id: '2',
          titulo: 'Tarea 2',
          descripcion: 'Descripción 2',
          fechaLimite: '2026-12-30',
          prioridad: 'Media',
          estado: 'En progreso',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ]
    };

    // ACT
    service.obtenerTareas().subscribe((respuesta) => {
      // ASSERT
      expect(respuesta.count).toBe(2);
      expect(respuesta.data.length).toBe(2);
      expect(respuesta.data[0].titulo).toEqual('Tarea 1');
    });

    // Simular la petición HTTP
    const req = httpMock.expectOne('http://localhost:3000/api/tareas');
    expect(req.request.method).toBe('GET');
    req.flush(tareasMock);
  });
});