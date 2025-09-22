import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InscritosList } from './inscritos-list';

describe('InscritosList', () => {
  let component: InscritosList;
  let fixture: ComponentFixture<InscritosList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscritosList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InscritosList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
