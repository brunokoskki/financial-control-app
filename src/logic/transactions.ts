import { isInMonth } from './dates';
import type { ISODate, Transaction, YearMonth } from '../types';

export function groupByDate(transactions: Transaction[]): Record<ISODate, Transaction[]> {
  const groups: Record<ISODate, Transaction[]> = {};
  for (const t of transactions) (groups[t.date] ??= []).push(t);
  return groups;
}

/** Painel do dia: do MENOR para o MAIOR valor (ignora o sinal). */
export function sortByAmountAscending(list: Transaction[]): Transaction[] {
  return [...list].sort((a, b) => Math.abs(a.amountCents) - Math.abs(b.amountCents));
}

/** Resultado líquido do dia (entradas menos saídas), em centavos. */
export function dayTotalCents(list: Transaction[]): number {
  return list.reduce((sum, t) => sum + t.amountCents, 0);
}

/**
 * Compra no crédito NÃO mexe no saldo: o dinheiro só sai quando a fatura
 * (um lançamento "bill") é paga. Decisão provisória; ver CLAUDE.md.
 */
function affectsBalance(t: Transaction): boolean {
  return t.status === 'paid' && t.paymentMethod !== 'credit';
}

/** Saldo atual = saldo inicial + tudo que já foi pago (fora o crédito). */
export function currentBalanceCents(transactions: Transaction[], initialBalanceCents: number): number {
  return transactions.filter(affectsBalance).reduce((sum, t) => sum + t.amountCents, initialBalanceCents);
}

/** Entradas e saídas já realizadas no mês (mesmo critério do saldo). */
export function monthSummary(transactions: Transaction[], ym: YearMonth) {
  let incomeCents = 0;
  let expenseCents = 0;
  for (const t of transactions) {
    if (!affectsBalance(t) || !isInMonth(t.date, ym)) continue;
    if (t.amountCents > 0) incomeCents += t.amountCents;
    else expenseCents += Math.abs(t.amountCents);
  }
  return { incomeCents, expenseCents };
}

export interface ExtratoGroup {
  date: ISODate;
  items: Transaction[];
}

/**
 * Extrato clássico do mês: só o que já aconteceu (pago, até hoje),
 * dias do mais recente para o mais antigo, e horários também do mais recente.
 */
export function buildExtratoGroups(
  transactions: Transaction[],
  ym: YearMonth,
  today: ISODate,
): ExtratoGroup[] {
  const done = transactions.filter(
    (t) => t.status === 'paid' && t.date <= today && isInMonth(t.date, ym),
  );
  const byDate = groupByDate(done);
  return Object.keys(byDate)
    .sort((a, b) => (a < b ? 1 : -1))
    .map((date) => ({
      date,
      items: byDate[date].sort((a, b) => (a.time < b.time ? 1 : -1)),
    }));
}
