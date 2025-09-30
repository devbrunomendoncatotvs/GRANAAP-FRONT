import { Component, ViewEncapsulation } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { mockTransfers } from '../../mocks/transfers.mock';
import { ITransfer } from '../../interfaces/transfers.interface';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-table-transfers',
  imports: [
    TableModule,
    ToastModule,
    CommonModule,
    TagModule,
    SelectButtonModule,
    ButtonModule,
    InputTextModule,
    FormsModule,
    SelectModule,
  ],
  templateUrl: './table-transfers.component.html',
  styleUrl: './table-transfers.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class TableTransfersComponent {
  transfers: ITransfer[] = mockTransfers;
  public periods = [{ name: 'Hoje' }, { name: 'Semana' }, { name: 'Mês' }];
}
