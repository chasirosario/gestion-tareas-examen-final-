import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RegistroTareaComponent } from './registro-tarea';

describe('RegistroTareaComponent', () => {
  let component: RegistroTareaComponent;
  let fixture: ComponentFixture<RegistroTareaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule,
        RegistroTareaComponent
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegistroTareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});