import type { DayFlags, ISODate, Transaction } from '../types';

/**
 * Gasto alto: soma dos gastos do dia (em centavos) acima deste valor.
 * ATENÇÃO: o critério de "gasto alto" ainda está EM ABERTO (docs/PROJECT_CONTEXT.md,
 * seção 15): pode virar % do saldo ou comparação com a média do mês.
 * Por enquanto é um valor fixo provisório, fácil de mudar aqui.
 */
export const HIGH_SPEND_THRESHOLD_CENTS = 30000; // R$ 300,00

/**
 * Deriva as flags de cada dia a partir dos lançamentos (seção 12 do documento):
 * - vencimento: conta/fatura (bill) ainda pendente
 * - recebimento: entrada (income) pendente, de hoje em diante
 * - gasto alto: soma dos gastos (expense) pagos do dia acima do limite
 * Só aparecem no resultado os dias que têm pelo menos uma flag.
 */
export function deriveDayFlags(
  transactions: Transaction[],
  today: ISODate,
  threshold: number = HIGH_SPEND_THRESHOLD_CENTS,
): Record<ISODate, DayFlags> {
  const result: Record<ISODate, DayFlags> = {};
  const spentByDay: Record<ISODate, number> = {};

  const flagsFor = (date: ISODate): DayFlags =>
    (result[date] ??= { due: false, income: false, highSpend: false });

  for (const t of transactions) {
    if (t.kind === 'bill' && t.status === 'pending') {
      flagsFor(t.date).due = true;
    } else if (t.kind === 'income' && t.status === 'pending' && t.date >= today) {
      flagsFor(t.date).income = true;
    } else if (t.kind === 'expense' && t.status === 'paid') {
      spentByDay[t.date] = (spentByDay[t.date] ?? 0) + Math.abs(t.amountCents);
    }
  }

  for (const [date, spent] of Object.entries(spentByDay)) {
    if (spent > threshold) flagsFor(date).highSpend = true;
  }
  return result;
}
