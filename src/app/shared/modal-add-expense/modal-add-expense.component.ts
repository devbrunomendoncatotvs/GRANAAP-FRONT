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
import { IModalityExpense } from '../../interfaces/categories-expense.interface';
import { InputText } from 'primeng/inputtext';
import { DatePicker } from 'primeng/datepicker';
import { InputNumber } from 'primeng/inputnumber';
import { Dialog } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { mockPaymentMethods } from '../../mocks/payment-methods.mock';
import { IPaymentMethods } from '../../interfaces/payment-methods.interface';
import { mockModalitysExpense } from '../../mocks/categories-expense.mock';

@Component({
  selector: 'app-modal-add-expense',
  imports: [
    Dialog,
    Toast,
    Select,
    InputNumber,
    FormsModule,
    DatePicker,
    Button,
    InputText,
  ],
  templateUrl: './modal-add-expense.component.html',
  styleUrl: './modal-add-expense.component.scss',
  providers: [MessageService],
  encapsulation: ViewEncapsulation.None,
})
export class ModalAddExpenseComponent implements OnInit {
  // eslint-disable-next-line no-unused-vars
  constructor(public messageService: MessageService) {}

  @Input() visibleDialogExpense: boolean = true;
  @Output() visibleDialogExpenseChange = new EventEmitter<boolean>();

  public modalityExpense: IModalityExpense[] = mockModalitysExpense;
  public selectedModalityExpense: IModalityExpense | undefined;

  public selectedCategory: any;
  public availableCategories: any[] = [];

  public paymentsMethods: IPaymentMethods[] = mockPaymentMethods;
  public selectedPaymentsMethods: IPaymentMethods | undefined;

  public date: Date | undefined;

  ngOnInit(): void {
    this.modalityExpense;
    this.paymentsMethods;
  }

  onModalityChange() {
    this.selectedCategory = null;

    if (this.selectedModalityExpense) {
      this.availableCategories = this.selectedModalityExpense.options || [];
    } else {
      this.availableCategories = [];
    }
  }

  public showDialog(): void {
    this.visibleDialogExpense = true;
  }

  public closeDialog(): void {
    this.visibleDialogExpenseChange.emit(false);
  }

  showSuccess() {
    this.messageService.add({
      severity: 'success',
      summary: 'Despesa criada!',
      detail: 'A despesa foi criada com sucesso.',
    });
  }
}
