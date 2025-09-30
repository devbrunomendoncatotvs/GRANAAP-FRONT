import { Data } from '@angular/router';

export interface ITransfer {
  id: string;
  title: string;
  type: TypeTransfer;
  category: string;
  method: MethodTransfer;
  value: string;
  data: Data | string;
  status: StatusTransfer;
}

export type TypeTransfer = 'Receita' | 'Despesa';

export type MethodTransfer = 'Carteira' | 'Cartão';

export type StatusTransfer = 'Recebido' | 'A receber' | 'Pago' | 'A ser pago';
