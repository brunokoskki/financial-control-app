import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BalanceCard } from '../components/BalanceCard';
import { DayDetailPanel } from '../components/DayDetailPanel';
import { ExtratoModal } from '../components/ExtratoModal';
import { MonthCalendar } from '../components/MonthCalendar';
import { MonthHeader } from '../components/MonthHeader';
import { useTransactions } from '../data/useTransactions';
import { addMonths, isInMonth, todayISO, yearMonthOf } from '../logic/dates';
import { deriveDayFlags } from '../logic/flags';
import { buildExtratoGroups, currentBalanceCents, groupByDate, monthSummary } from '../logic/transactions';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import type { ISODate, YearMonth } from '../types';

/** Tela principal: guarda o estado (mês, dia selecionado, extrato aberto) e junta os componentes. */
export function HomeScreen() {
  // "Hoje" é calculado uma vez, quando a tela abre.
  const [today] = useState<ISODate>(() => todayISO());
  const { transactions, initialBalanceCents } = useTransactions(today);

  const [yearMonth, setYearMonth] = useState<YearMonth>(() => yearMonthOf(today));
  const [selected, setSelected] = useState<ISODate | null>(today);
  const [extratoOpen, setExtratoOpen] = useState(false);

  const flags = useMemo(() => deriveDayFlags(transactions, today), [transactions, today]);
  const byDate = useMemo(() => groupByDate(transactions), [transactions]);
  const balance = useMemo(() => currentBalanceCents(transactions, initialBalanceCents), [transactions, initialBalanceCents]);
  const summary = useMemo(() => monthSummary(transactions, yearMonth), [transactions, yearMonth]);
  const extratoGroups = useMemo(() => buildExtratoGroups(transactions, yearMonth, today), [transactions, yearMonth, today]);

  function goToMonth(delta: number) {
    const next = addMonths(yearMonth, delta);
    setYearMonth(next);
    // Mantém o painel do dia útil: hoje, se estiver neste mês; senão nenhum dia.
    setSelected(isInMonth(today, next) ? today : null);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.wrap}>
          <BalanceCard
            balanceCents={balance}
            incomeCents={summary.incomeCents}
            expenseCents={summary.expenseCents}
            onPress={() => setExtratoOpen(true)}
          />
          <MonthHeader yearMonth={yearMonth} onPrev={() => goToMonth(-1)} onNext={() => goToMonth(1)} />
          <MonthCalendar yearMonth={yearMonth} today={today} selected={selected} flags={flags} onSelect={setSelected} />
          {selected && <DayDetailPanel date={selected} transactions={byDate[selected] ?? []} />}
          <Text style={styles.hint}>Toque em um dia pra ver os lançamentos · toque no saldo pro extrato completo</Text>
        </View>
      </ScrollView>

      <ExtratoModal visible={extratoOpen} yearMonth={yearMonth} groups={extratoGroups} onClose={() => setExtratoOpen(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 60 },
  wrap: { width: '100%', maxWidth: 460, alignSelf: 'center' },
  hint: { textAlign: 'center', fontSize: 11.5, fontFamily: fonts.text, color: colors.textFaint, marginTop: 22 },
});
