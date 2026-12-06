import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';
import WaterLogItem from '../../components/WaterLogItem';
import { colors, spacing, typography } from '../../theme';
import type { WaterLog } from '../../types';

// Dados fixos da Rodada R0 (serão substituídos pelo AppProvider na R2)
const FIXED_WATER_LOGS: WaterLog[] = [
  { id: 'w1', volumeMl: 500, time: '12:00' },
  { id: 'w2', volumeMl: 200, time: '11:00' },
  { id: 'w3', volumeMl: 300, time: '09:00' },
  { id: 'w4', volumeMl: 200, time: '07:00' },
];

export default function AguaScreen() {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader title="Água" subtitle="Sua hidratação, no seu ritmo." />

        <View style={styles.summary}>
          <Text style={styles.summaryValue}>1.200 ml</Text>
          <Text style={styles.summaryGoal}>de 2.000 ml</Text>
          <Text style={styles.summaryPercent}>60% da meta</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Registrar água</Text>
          <View style={styles.shortcutsRow}>
            <PrimaryButton
              label="+200 ml"
              variant="softBlue"
              size="sm"
              style={styles.shortcutButton}
              onPress={() => console.log('Adicionar 200 ml')}
            />
            <PrimaryButton
              label="+300 ml"
              variant="softBlue"
              size="sm"
              style={styles.shortcutButton}
              onPress={() => console.log('Adicionar 300 ml')}
            />
            <PrimaryButton
              label="+500 ml"
              variant="softBlue"
              size="sm"
              style={styles.shortcutButton}
              onPress={() => console.log('Adicionar 500 ml')}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Histórico de hoje</Text>
            <Text style={styles.historyCount}>
              {`${FIXED_WATER_LOGS.length} registros`}
            </Text>
          </View>

          <View style={styles.list}>
            {FIXED_WATER_LOGS.map((log) => (
              <WaterLogItem
                key={log.id}
                volumeMl={log.volumeMl}
                time={log.time}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  summary: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
  },
  summaryValue: {
    fontFamily: typography.semibold,
    fontSize: 28,
    color: colors.blue,
  },
  summaryGoal: {
    fontFamily: typography.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  summaryPercent: {
    fontFamily: typography.regular,
    fontSize: 12,
    color: colors.blue,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    fontFamily: typography.semibold,
    fontSize: 16,
    color: colors.textPrimary,
  },
  shortcutsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  shortcutButton: {
    flex: 1,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyCount: {
    fontFamily: typography.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  list: {
    gap: spacing.xs,
  },
});
