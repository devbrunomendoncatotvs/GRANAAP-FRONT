/* eslint-disable no-unused-vars */
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewEncapsulation,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { Select } from 'primeng/select';
import { ICategoriesRevenue } from '../../interfaces/categories-revenue.interface';
import { mockCategoriesRevenue } from '../../mocks/categories-revenue.mock';
import { InputText } from 'primeng/inputtext';
import { DatePicker } from 'primeng/datepicker';
import { InputNumber } from 'primeng/inputnumber';
import { Dialog } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-modal-add-revenue',
  imports: [
    Button,
    Select,
    FormsModule,
    InputText,
    DatePicker,
    InputNumber,
    Dialog,
    Toast,
  ],
  templateUrl: './modal-add-revenue.component.html',
  styleUrl: './modal-add-revenue.component.scss',
  encapsulation: ViewEncapsulation.None,
  providers: [MessageService],
})
export class ModalAddRevenueComponent implements OnInit {
  constructor(public messageService: MessageService) {}

  @Input() visibleDialogRevenue: boolean = true;
  @Output() visibleDialogRevenueChange = new EventEmitter<boolean>();

  public categoriesRevenue: ICategoriesRevenue[] = mockCategoriesRevenue;
  public selectedCategorieRevenue: ICategoriesRevenue | undefined;

  public date: Date | undefined;

  ngOnInit(): void {
    this.categoriesRevenue;
  }

  public showDialog(): void {
    this.visibleDialogRevenue = true;
  }

  public closeDialog(): void {
    this.visibleDialogRevenueChange.emit(false);
  }

  showSuccess() {
    this.messageService.add({
      severity: 'success',
      summary: 'Receita criada!',
      detail: 'A receita foi criada com sucesso.',
    });
  }
}
