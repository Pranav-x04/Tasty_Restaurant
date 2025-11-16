import { ComponentFixture, TestBed } from '@angular/core/testing';
import { confrimDialog } from './confirm-dialog';

describe('confirmDialog', () => {
  let component: confrimDialog
  let fixture: ComponentFixture<confrimDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [confrimDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(confrimDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
