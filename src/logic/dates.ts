// Funções puras de data. Usamos texto "AAAA-MM-DD" em vez de objetos Date
// para evitar bugs de fuso horário; textos nesse formato também se comparam
// corretamente com < e > ("2026-03-09" < "2026-03-10").
import type { ISODate, YearMonth } from '../types';

const pad2 = (n: number) => String(n).padStart(2, '0');

export const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

/** month: 0 = janeiro */
export function toISODate(year: number, month: number, day: number): ISODate {
  return `${year}-${pad2(month + 1)}-${pad2(day)}`;
}

export function parseISODate(iso: ISODate): { year: number; month: number; day: number } {
  const [year, month, day] = iso.split('-').map(Number);
  return { year, month: month - 1, day };
}

export function todayISO(now: Date = new Date()): ISODate {
  return toISODate(now.getFullYear(), now.getMonth(), now.getDate());
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/** Dia da semana do dia 1 (0 = domingo). */
export function firstWeekday(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

export function addDays(iso: ISODate, amount: number): ISODate {
  const { year, month, day } = parseISODate(iso);
  const d = new Date(year, month, day + amount);
  return toISODate(d.getFullYear(), d.getMonth(), d.getDate());
}

export function addMonths(ym: YearMonth, amount: number): YearMonth {
  const d = new Date(ym.year, ym.month + amount, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
}

export function yearMonthOf(iso: ISODate): YearMonth {
  const { year, month } = parseISODate(iso);
  return { year, month };
}

export function isInMonth(iso: ISODate, ym: YearMonth): boolean {
  return iso.startsWith(`${ym.year}-${pad2(ym.month + 1)}-`);
}

export function monthTitle(ym: YearMonth): string {
  return `${MONTH_NAMES[ym.month]} ${ym.year}`;
}

/** "15 de março" */
export function formatDayLong(iso: ISODate): string {
  const { month, day } = parseISODate(iso);
  return `${day} de ${MONTH_NAMES[month].toLowerCase()}`;
}
