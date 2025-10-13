import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalAddRevenueComponent } from './modal-add-revenue.component';

describe('ModalAddRevenueComponent', () => {
  let component: ModalAddRevenueComponent;
  let fixture: ComponentFixture<ModalAddRevenueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalAddRevenueComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalAddRevenueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
