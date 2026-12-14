import { Pressable, StyleSheet, Text, View } from 'react-native';
import { buildMonthGrid } from '../logic/calendar';
import { parseISODate } from '../logic/dates';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import type { DayFlags, ISODate, YearMonth } from '../types';

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

interface Props {
  yearMonth: YearMonth;
  today: ISODate;
  selected: ISODate | null;
  flags: Record<ISODate, DayFlags>;
  onSelect: (date: ISODate) => void;
}

export function MonthCalendar({ yearMonth, today, selected, flags, onSelect }: Props) {
  const weeks = buildMonthGrid(yearMonth);

  return (
    <View>
      <View style={styles.weekRow}>
        {WEEKDAYS.map((w, i) => (
          <Text key={i} style={styles.weekday}>{w}</Text>
        ))}
      </View>

      {weeks.map((week, wi) => (
        <View key={wi} style={styles.weekRow}>
          {week.map((date, di) =>
            date === null ? (
              <View key={di} style={styles.cellWrap} />
            ) : (
              <DayCell
                key={date}
                date={date}
                isToday={date === today}
                isSelected={date === selected}
                flags={flags[date]}
                onPress={() => onSelect(date)}
              />
            ),
          )}
        </View>
      ))}

      <View style={styles.legend}>
        <LegendItem color={colors.due} label="Vencimento" />
        <LegendItem color={colors.income} label="Recebimento" />
        <LegendItem color={colors.expense} label="Gasto alto" />
        <LegendItem color={colors.highlight} label="Hoje" />
      </View>
    </View>
  );
}

interface DayCellProps {
  date: ISODate;
  isToday: boolean;
  isSelected: boolean;
  flags?: DayFlags;
  onPress: () => void;
}

function DayCell({ date, isToday, isSelected, flags, onPress }: DayCellProps) {
  const day = parseISODate(date).day;
  // Vários pontinhos lado a lado quando o dia tem mais de uma flag.
  const dots: string[] = [];
  if (flags?.due) dots.push(colors.due);
  if (flags?.income) dots.push(colors.income);
  if (flags?.highSpend) dots.push(colors.expense);

  return (
    <View style={styles.cellWrap}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Dia ${day}`}
        style={[styles.day, isToday && styles.today, isSelected && styles.selected]}
      >
        <Text style={[styles.dayText, isToday && styles.dayTextToday]}>{day}</Text>
        {dots.length > 0 && (
          <View style={styles.flags}>
            {dots.map((c) => (
              <View key={c} style={[styles.dot, { backgroundColor: c }]} />
            ))}
          </View>
        )}
      </Pressable>
    </View>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  weekRow: { flexDirection: 'row' },
  weekday: { flex: 1, textAlign: 'center', fontSize: 11, fontFamily: fonts.textMedium, color: colors.textFaint, marginBottom: 6 },
  cellWrap: { flex: 1, aspectRatio: 1, padding: 2 },
  day: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.border, borderRadius: 10,
  },
  today: { borderWidth: 1.5, borderColor: colors.highlight },
  selected: { backgroundColor: colors.panel2, borderColor: colors.highlight },
  dayText: { fontSize: 13, fontFamily: fonts.text, color: colors.text },
  dayTextToday: { fontFamily: fonts.textSemi },
  flags: { position: 'absolute', bottom: 6, flexDirection: 'row', gap: 3 },
  dot: { width: 5, height: 5, borderRadius: 3 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16, rowGap: 6, marginTop: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 7, height: 7, borderRadius: 4 },
  legendText: { fontSize: 11.5, fontFamily: fonts.text, color: colors.textDim },
});
