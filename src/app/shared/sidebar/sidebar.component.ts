import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { Image } from 'primeng/image';
import { Divider } from 'primeng/divider';

@Component({
  selector: 'app-sidebar',
  imports: [ButtonModule, AvatarModule, Image, Divider],
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {}
