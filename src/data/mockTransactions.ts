// Dados FICTÍCIOS. Gerados em relação à data de hoje para sempre haver algo na tela.
// Quando existir banco de dados, este arquivo deixa de ser usado
// (veja useTransactions.ts) e nada na interface precisa mudar.
import { addDays, addMonths, daysInMonth, toISODate, yearMonthOf } from '../logic/dates';
import type { ISODate, PaymentMethod, Transaction, TransactionKind } from '../types';

export const INITIAL_BALANCE_CENTS = 150000; // R$ 1.500,00

type Recent = [daysAgo: number, time: string, description: string, cents: number, method: PaymentMethod];

// Gastos dos últimos ~20 dias (valores negativos = saída). Dois dias passam do
// limite de "gasto alto" para a flag vermelha aparecer.
const RECENT_EXPENSES: Recent[] = [
  [0, '08:15', 'Uber', -1830, 'credit'],
  [0, '19:42', 'iFood', -4790, 'credit'],
  [1, '17:30', 'Mercado', -8940, 'debit'],
  [2, '09:10', 'Café', -1250, 'pix'],
  [3, '14:05', 'Eletrônicos online', -21900, 'credit'],
  [3, '18:20', 'Farmácia', -13050, 'debit'],
  [4, '07:50', 'Padaria', -1860, 'pix'],
  [5, '20:00', 'Cinema', -6400, 'credit'],
  [5, '23:10', 'Uber', -2750, 'credit'],
  [6, '06:30', 'Academia', -11990, 'debit'],
  [8, '13:00', 'Restaurante', -8700, 'credit'],
  [9, '12:15', 'Posto de gasolina', -25000, 'debit'],
  [9, '19:00', 'Mercado', -12300, 'debit'],
  [11, '03:00', 'Assinatura de música', -2190, 'credit'],
  [13, '15:40', 'Livraria', -7450, 'credit'],
  [15, '20:30', 'iFood', -5320, 'credit'],
  [18, '10:00', 'Mercado', -15890, 'debit'],
];

// Lançamentos que se repetem todo mês (mês passado, atual e próximo).
type Monthly = [day: number, time: string, description: string, cents: number, method: PaymentMethod, kind: TransactionKind];

const MONTHLY: Monthly[] = [
  [5, '09:00', 'Salário', 380000, 'transfer', 'income'],
  [25, '14:00', 'Freelance', 80000, 'pix', 'income'],
  [8, '10:20', 'Aluguel', -120000, 'auto_debit', 'bill'],
  [10, '06:00', 'Cartão Nubank — fatura', -68340, 'auto_debit', 'bill'],
  [20, '06:00', 'Internet', -9990, 'auto_debit', 'bill'],
  [28, '06:00', 'Energia', -18745, 'auto_debit', 'bill'],
];

export function generateMockTransactions(today: ISODate): Transaction[] {
  const list: Transaction[] = [];
  // Até hoje = pago; depois de hoje = pendente.
  const statusOf = (date: ISODate) => (date <= today ? 'paid' : 'pending') as Transaction['status'];

  RECENT_EXPENSES.forEach(([daysAgo, time, description, amountCents, paymentMethod], i) => {
    const date = addDays(today, -daysAgo);
    list.push({ id: `exp-${i}`, description, amountCents, date, time, paymentMethod, kind: 'expense', status: 'paid' });
  });

  const base = yearMonthOf(today);
  for (const offset of [-1, 0, 1]) {
    const ym = addMonths(base, offset);
    MONTHLY.forEach(([day, time, description, amountCents, paymentMethod, kind], i) => {
      const date = toISODate(ym.year, ym.month, Math.min(day, daysInMonth(ym.year, ym.month)));
      list.push({ id: `${kind}-${date}-${i}`, description, amountCents, date, time, paymentMethod, kind, status: statusOf(date) });
    });
  }
  return list;
}

