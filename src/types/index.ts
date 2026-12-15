// Tipos do app. Mantenha este arquivo pequeno e sem lógica:
// ele é o "contrato" entre os dados (mock hoje, banco amanhã) e a interface.

/** Data no formato "AAAA-MM-DD" (ex.: "2026-03-15"). Texto puro, sem fuso horário. */
export type ISODate = string;

/** Horário no formato "HH:mm" (ex.: "19:42"). */
export type TimeString = string;

export type PaymentMethod =
  | 'credit' // cartão de crédito
  | 'debit' // cartão de débito
  | 'transfer' // transferência
  | 'pix'
  | 'auto_debit' // débito automático
  | 'cash'; // dinheiro

/** expense = gasto, income = entrada, bill = conta/fatura a vencer */
export type TransactionKind = 'expense' | 'income' | 'bill';

export type TransactionStatus = 'pending' | 'paid';

export interface Transaction {
  id: string;
  description: string;
  /** Valor em CENTAVOS (inteiro). Positivo = entrada, negativo = saída. */
  amountCents: number;
  date: ISODate;
  time: TimeString;
  paymentMethod: PaymentMethod;
  kind: TransactionKind;
  status: TransactionStatus;
}

/** Flags de um dia do calendário. São DERIVADAS dos lançamentos, nunca salvas. */
export interface DayFlags {
  due: boolean; // vencimento
  income: boolean; // recebimento
  highSpend: boolean; // gasto alto
}

export interface YearMonth {
  year: number;
  /** 0 = janeiro ... 11 = dezembro (mesmo padrão do JavaScript) */
  month: number;
}
