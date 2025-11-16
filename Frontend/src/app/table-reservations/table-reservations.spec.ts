import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableReservations } from './table-reservations';

describe('TableReservations', () => {
  let component: TableReservations;
  let fixture: ComponentFixture<TableReservations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableReservations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableReservations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
