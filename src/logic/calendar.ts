import { daysInMonth, firstWeekday, toISODate } from './dates';
import type { ISODate, YearMonth } from '../types';

/**
 * Monta o mês como lista de semanas (domingo a sábado).
 * Cada posição é uma data ISO, ou null para os espaços vazios do começo/fim.
 */
export function buildMonthGrid({ year, month }: YearMonth): (ISODate | null)[][] {
  const cells: (ISODate | null)[] = [];
  for (let i = 0; i < firstWeekday(year, month); i++) cells.push(null);
  for (let d = 1; d <= daysInMonth(year, month); d++) cells.push(toISODate(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: (ISODate | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}
