import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFoodDialog } from './add-food-dialog';

describe('AddFoodDialog', () => {
  let component: AddFoodDialog;
  let fixture: ComponentFixture<AddFoodDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddFoodDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddFoodDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
