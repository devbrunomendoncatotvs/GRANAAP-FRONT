import { Component } from '@angular/core';
import { CardInfoComponent } from './components/card-info/card-info.component';

@Component({
  selector: 'app-home',
  imports: [CardInfoComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
