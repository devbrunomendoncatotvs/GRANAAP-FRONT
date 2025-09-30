import { Component } from '@angular/core';
import { CardInfoComponent } from './components/card-info/card-info.component';
import { TableTransfersComponent } from '../../shared/table-transfers/table-transfers.component';

@Component({
  selector: 'app-home',
  imports: [CardInfoComponent, TableTransfersComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
