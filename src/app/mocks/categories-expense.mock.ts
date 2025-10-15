import { IModalityExpense } from '../interfaces/categories-expense.interface';

export const mockModalitysExpense: IModalityExpense[] = [
  {
    name: 'Moradia e Contas Fixas',
    options: [
      { name: 'Aluguel/Hipoteca' },
      { name: 'Condomínio/Taxas' },
      { name: 'Energia Elétrica' },
      { name: 'Água e Saneamento' },
      { name: 'Gás' },
      { name: 'Internet e TV' },
      { name: 'Manutenção/Reparos' },
    ],
  },

  {
    name: 'Alimentação',
    options: [
      { name: 'Supermercado' },
      { name: 'Restaurantes' },
      { name: 'Lanches/Cafés' },
      { name: 'Delivery' },
      { name: 'Bebidas (Não Alcoólicas)' },
      { name: 'Bebidas (Alcoólicas)' },
    ],
  },

  {
    name: 'Transporte',
    options: [
      { name: 'Combustível' },
      { name: 'Manutenção Veicular' },
      { name: 'Estacionamento/Pedágio' },
      { name: 'Transporte Público' },
      { name: 'Aplicativos de Transporte' },
      { name: 'Financiamento Veicular' },
      { name: 'Seguro Veicular' },
    ],
  },

  {
    name: 'Saúde e Bem-Estar',
    options: [
      { name: 'Plano de Saúde' },
      { name: 'Farmácia/Medicamentos' },
      { name: 'Consultas/Exames' },
      { name: 'Academia/Esportes' },
      { name: 'Cuidados Pessoais' },
    ],
  },

  {
    name: 'Educação',
    options: [
      { name: 'Mensalidade Escolar' },
      { name: 'Cursos Livres' },
      { name: 'Material Escolar/Livros' },
    ],
  },

  {
    name: 'Lazer e Entretenimento',
    options: [
      { name: 'Viagens' },
      { name: 'Passeios/Cinema' },
      { name: 'Jogos/Hobbies' },
      { name: 'Presentes/Doações' },
    ],
  },

  {
    name: 'Dívidas e Investimentos',
    options: [
      { name: 'Empréstimos/Financiamentos' },
      { name: 'Fatura do Cartão' },
      { name: 'Investimentos' },
    ],
  },
];
