import { useMemo } from 'react';
import { INITIAL_BALANCE_CENTS, generateMockTransactions } from './mockTransactions';
import type { ISODate, Transaction } from '../types';

/**
 * ÚNICO ponto onde a interface pega os lançamentos.
 * Hoje devolve dados fictícios. Para usar banco de dados depois, troque só o
 * corpo desta função (a interface continua recebendo o mesmo formato).
 */
export function useTransactions(today: ISODate): {
  transactions: Transaction[];
  initialBalanceCents: number;
} {
  const transactions = useMemo(() => generateMockTransactions(today), [today]);
  return { transactions, initialBalanceCents: INITIAL_BALANCE_CENTS };
}
