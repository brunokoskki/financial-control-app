import { Pressable, StyleSheet, Text, View } from 'react-native';
import { formatBRL } from '../logic/money';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';

interface Props {
  balanceCents: number;
  incomeCents: number;
  expenseCents: number;
  onPress: () => void;
}

export function BalanceCard({ balanceCents, incomeCents, expenseCents, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Abrir extrato"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Text style={styles.hint}>extrato →</Text>
      <Text style={styles.label}>Saldo atual</Text>
      <Text style={styles.value}>{formatBRL(balanceCents)}</Text>
      <View style={styles.sub}>
        <View style={styles.subItem}>
          <View style={[styles.dot, { backgroundColor: colors.income }]} />
          <Text style={styles.subText}>Entradas · {formatBRL(incomeCents)}</Text>
        </View>
        <View style={styles.subItem}>
          <View style={[styles.dot, { backgroundColor: colors.expense }]} />
          <Text style={styles.subText}>Saídas · {formatBRL(expenseCents)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel2,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 18,
  },
  pressed: { borderColor: colors.borderHover },
  hint: { position: 'absolute', top: 20, right: 22, fontSize: 12, fontFamily: fonts.textMedium, color: colors.textFaint },
  label: { fontSize: 13, fontFamily: fonts.textMedium, color: colors.textDim },
  value: { fontSize: 34, fontFamily: fonts.numSemi, color: colors.text, letterSpacing: -0.5, marginTop: 6 },
  sub: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18, rowGap: 6, marginTop: 14 },
  subItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  subText: { fontSize: 12.5, fontFamily: fonts.text, color: colors.textDim },
  dot: { width: 7, height: 7, borderRadius: 4 },
});
