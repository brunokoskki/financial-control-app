import { StyleSheet, Text, View } from 'react-native';
import { formatBRL } from '../logic/money';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import type { PaymentMethod, Transaction } from '../types';

const METHOD_LABEL: Record<PaymentMethod, string> = {
  credit: 'Cartão de crédito',
  debit: 'Cartão de débito',
  transfer: 'Transferência',
  pix: 'Pix',
  auto_debit: 'Débito automático',
  cash: 'Dinheiro',
};

export function TransactionRow({ transaction: t, first }: { transaction: Transaction; first?: boolean }) {
  const pending = t.status === 'pending' ? 'Pendente · ' : '';
  return (
    <View style={[styles.row, !first && styles.rowBorder]}>
      <View style={styles.left}>
        <Text style={styles.name}>{t.description}</Text>
        <Text style={styles.meta}>
          {pending}
          {t.time} · {METHOD_LABEL[t.paymentMethod]}
        </Text>
      </View>
      <Text style={[styles.amount, t.amountCents > 0 && styles.amountIn]}>
        {formatBRL(t.amountCents, { signed: true })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 11 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  left: { flexShrink: 1, gap: 2, paddingRight: 12 },
  name: { fontSize: 13.5, fontFamily: fonts.textMedium, color: colors.text },
  meta: { fontSize: 11.5, fontFamily: fonts.text, color: colors.textFaint },
  amount: { fontSize: 14, fontFamily: fonts.numSemi, color: colors.text },
  amountIn: { color: colors.income },
});
