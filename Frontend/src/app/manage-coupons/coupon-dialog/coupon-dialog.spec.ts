import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CouponDialog } from './coupon-dialog';

describe('CouponDialog', () => {
  let component: CouponDialog;
  let fixture: ComponentFixture<CouponDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CouponDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CouponDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
