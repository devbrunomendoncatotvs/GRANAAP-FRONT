import { Component, inject, ViewEncapsulation } from '@angular/core';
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
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ConfirmPopupModule } from 'primeng/confirmpopup';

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
    ConfirmDialog,
    ConfirmPopupModule,
  ],
  templateUrl: './table-transfers.component.html',
  styleUrl: './table-transfers.component.scss',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService],
})
export class TableTransfersComponent {
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  transfers: ITransfer[] = mockTransfers;
  public periods = [{ name: 'Hoje' }, { name: 'Semana' }, { name: 'Mês' }];

  confirmDeletTransfer() {
    this.confirmationService.confirm({
      header: 'Deseja deletar essa transferência?',
      message: 'Uma vez deletada não poderá recuperá-la.',

      rejectButtonProps: {
        label: 'Cancelar',
      },

      acceptButtonProps: {
        label: 'Confirmar',
      },

      accept: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Transferência deletada!',
          detail: 'A transferência foi deletada com sucesso.',
        });
      },
    });
  }
}
