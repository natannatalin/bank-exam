import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vectors } from './vectors';

describe('Vectors', () => {
  let component: Vectors;
  let fixture: ComponentFixture<Vectors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vectors],
    }).compileComponents();

    fixture = TestBed.createComponent(Vectors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
