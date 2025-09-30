import { ITransfer } from '../interfaces/transfers.interface';

export const mockTransfers: ITransfer[] = [
  {
    id: '1',
    title: 'Salário',
    type: 'Receita',
    category: 'Salário',
    method: 'Carteira',
    value: '2.680,00',
    data: new Date().toLocaleDateString(),
    status: 'Recebido',
  },
  {
    id: '2',
    title: 'Faculdade',
    type: 'Despesa',
    category: 'Estudo',
    method: 'Carteira',
    value: '258,00',
    data: new Date().toLocaleDateString(),
    status: 'Pago',
  },
  {
    id: '3',
    title: 'Cartão',
    type: 'Despesa',
    category: 'Cartões',
    method: 'Carteira',
    value: '680,00',
    data: new Date().toLocaleDateString(),
    status: 'Pago',
  },
  {
    id: '4',
    title: 'Aluguel',
    type: 'Despesa',
    category: 'Moradia',
    method: 'Carteira',
    value: '900,00',
    data: new Date().toLocaleDateString(),
    status: 'A ser pago',
  },
];
