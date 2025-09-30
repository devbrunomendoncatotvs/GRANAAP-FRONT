import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableTransfersComponent } from './table-transfers.component';

describe('TableTransfersComponent', () => {
  let component: TableTransfersComponent;
  let fixture: ComponentFixture<TableTransfersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableTransfersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableTransfersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
