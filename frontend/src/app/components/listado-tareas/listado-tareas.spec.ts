import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ListadoTareasComponent } from './listado-tareas';

describe('ListadoTareasComponent - TDD', () => {
  let component: ListadoTareasComponent;
  let fixture: ComponentFixture<ListadoTareasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        ListadoTareasComponent
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoTareasComponent);
    component = fixture.componentInstance;
  });

  // PRUEBA QUE FALLARÁ INICIALMENTE (TDD)
  it('debe tener un método para filtrar tareas por prioridad', () => {
    // ASSERT - Esta aserción fallará porque el método NO EXISTE
    expect(component.filtrarPorPrioridad).toBeDefined();
  });
});