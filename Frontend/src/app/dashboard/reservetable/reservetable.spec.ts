import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reservetable } from './reservetable';

describe('Reservetable', () => {
  let component: Reservetable;
  let fixture: ComponentFixture<Reservetable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reservetable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reservetable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
