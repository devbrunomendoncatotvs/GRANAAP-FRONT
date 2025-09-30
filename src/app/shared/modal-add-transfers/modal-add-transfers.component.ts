import { Component, ViewEncapsulation } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { Button, ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Tooltip } from 'primeng/tooltip';

@Component({
  selector: 'app-modal-add-transfers',
  imports: [Button, Dialog, InputTextModule, ButtonModule, Tooltip],
  templateUrl: './modal-add-transfers.component.html',
  styleUrl: './modal-add-transfers.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ModalAddTransfersComponent {
  visible: boolean = false;
  showDialog() {
    this.visible = true;
  }
}
