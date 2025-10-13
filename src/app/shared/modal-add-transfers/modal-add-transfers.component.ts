import { Component, ViewEncapsulation } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { Button, ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Tooltip } from 'primeng/tooltip';
import { ModalAddRevenueComponent } from '../modal-add-revenue/modal-add-revenue.component';

@Component({
  selector: 'app-modal-add-transfers',
  imports: [
    Button,
    Dialog,
    InputTextModule,
    ButtonModule,
    Tooltip,
    ModalAddRevenueComponent,
  ],
  templateUrl: './modal-add-transfers.component.html',
  styleUrl: './modal-add-transfers.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ModalAddTransfersComponent {
  isRevenueDialogVisible: boolean = false;
  visibleDialogTransfers: boolean = false;

  showDialogTransfers() {
    this.visibleDialogTransfers = true;
  }

  openRevenueForm() {
    this.isRevenueDialogVisible = true;
  }

  closeRevenueForm() {
    this.isRevenueDialogVisible = false;
    this.visibleDialogTransfers = false;
  }

  closeDialogTransfers() {
    this.visibleDialogTransfers = false;
  }
}
