import { Component, Input } from '@angular/core';
import { Image } from 'primeng/image';

@Component({
  selector: 'app-card-info',
  imports: [Image],
  templateUrl: './card-info.component.html',
  styleUrl: './card-info.component.scss',
})
export class CardInfoComponent {
  @Input() public titleCard: string = '';

  @Input() public priceCard: string = '';

  @Input() public iconCard: string = '';
}
