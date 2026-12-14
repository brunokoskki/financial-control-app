import { StyleSheet, Text, View } from 'react-native';
import { formatDayLong } from '../logic/dates';
import { formatBRL } from '../logic/money';
import { dayTotalCents, sortByAmountAscending } from '../logic/transactions';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import type { ISODate, Transaction } from '../types';
import { TransactionRow } from './TransactionRow';

interface Props {
  date: ISODate;
  /** Lançamentos DESTE dia (qualquer ordem; o painel ordena). */
  transactions: Transaction[];
}

export function DayDetailPanel({ date, transactions }: Props) {
  const sorted = sortByAmountAscending(transactions);
  const total = dayTotalCents(transactions);
  const count = transactions.length;

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.date}>{formatDayLong(date)}</Text>
        {count > 0 && (
          <Text style={[styles.total, total > 0 && { color: colors.income }]}>
            {formatBRL(total, { signed: true })}
          </Text>
        )}
      </View>
      <Text style={styles.sub}>
        {count === 0 ? 'Nenhum lançamento neste dia' : `${count} ${count === 1 ? 'lançamento' : 'lançamentos'}`}
      </Text>
      {sorted.map((t, i) => (
        <TransactionRow key={t.id} transaction={t} first={i === 0} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    marginTop: 22, backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.border,
    borderRadius: 16, paddingHorizontal: 18, paddingTop: 18, paddingBottom: 6,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  date: { fontSize: 15, fontFamily: fonts.numSemi, color: colors.text },
  total: { fontSize: 14, fontFamily: fonts.numSemi, color: colors.expense },
  sub: { fontSize: 12, fontFamily: fonts.text, color: colors.textFaint, marginTop: 4, marginBottom: 10 },
});
