import { Pressable, StyleSheet, Text, View } from 'react-native';
import { monthTitle } from '../logic/dates';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import type { YearMonth } from '../types';

interface Props {
  yearMonth: YearMonth;
  onPrev: () => void;
  onNext: () => void;
}

export function MonthHeader({ yearMonth, onPrev, onNext }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{monthTitle(yearMonth)}</Text>
      <View style={styles.buttons}>
        <NavButton label="‹" a11y="Mês anterior" onPress={onPrev} />
        <NavButton label="›" a11y="Próximo mês" onPress={onNext} />
      </View>
    </View>
  );
}

function NavButton({ label, a11y, onPress }: { label: string; a11y: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={a11y} hitSlop={6} style={styles.btn}>
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 26, marginBottom: 14 },
  title: { fontSize: 19, fontFamily: fonts.numSemi, color: colors.text },
  buttons: { flexDirection: 'row', gap: 8 },
  btn: {
    width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.panel2, borderWidth: 1, borderColor: colors.border,
  },
  btnText: { color: colors.text, fontSize: 16, lineHeight: 18 },
});
