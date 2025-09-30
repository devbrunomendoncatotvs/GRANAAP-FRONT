import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalAddTransfersComponent } from './modal-add-transfers.component';

describe('ModalAddTransfersComponent', () => {
  let component: ModalAddTransfersComponent;
  let fixture: ComponentFixture<ModalAddTransfersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalAddTransfersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalAddTransfersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
