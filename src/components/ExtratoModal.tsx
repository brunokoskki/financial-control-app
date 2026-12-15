import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatDayLong, MONTH_NAMES } from '../logic/dates';
import type { ExtratoGroup } from '../logic/transactions';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import type { YearMonth } from '../types';
import { TransactionRow } from './TransactionRow';

interface Props {
  visible: boolean;
  yearMonth: YearMonth;
  groups: ExtratoGroup[];
  onClose: () => void;
}

/** Extrato clássico: Modal nativo que sobe de baixo (sem bibliotecas extras). */
export function ExtratoModal({ visible, yearMonth, groups, onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Fechar extrato" />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <View style={styles.header}>
          <Text style={styles.title}>Extrato — {MONTH_NAMES[yearMonth.month]}</Text>
          <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel="Fechar">
            <Text style={styles.close}>✕</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 28 + insets.bottom }}>
          {groups.length === 0 && <Text style={styles.empty}>Nenhum lançamento realizado neste mês.</Text>}
          {groups.map((g) => (
            <View key={g.date} style={styles.group}>
              <Text style={styles.groupLabel}>{formatDayLong(g.date)}</Text>
              {g.items.map((t, i) => (
                <TransactionRow key={t.id} transaction={t} first={i === 0} />
              ))}
            </View>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  // O fundo escuro ocupa a tela toda; a "sheet" fica colada embaixo.
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: colors.overlay },
  sheet: {
    position: 'absolute', bottom: 0, left: 0, right: 0, maxHeight: '82%', width: '100%', maxWidth: 460, alignSelf: 'center',
    backgroundColor: colors.bg, borderWidth: 1, borderColor: colors.border,
    borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: 20, paddingTop: 20,
  },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border, alignSelf: 'center', marginBottom: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  title: { fontSize: 17, fontFamily: fonts.numSemi, color: colors.text },
  close: { fontSize: 20, color: colors.textFaint },
  group: { marginBottom: 18 },
  groupLabel: { fontSize: 11.5, fontFamily: fonts.textSemi, color: colors.textFaint, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 2 },
  empty: { fontSize: 13, fontFamily: fonts.text, color: colors.textFaint },
});
