import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { ModalAddTransfersComponent } from './shared/modal-add-transfers/modal-add-transfers.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarComponent, ModalAddTransfersComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
