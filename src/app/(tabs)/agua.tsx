import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EmptyState from '../../components/EmptyState';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';
import WaterLogItem from '../../components/WaterLogItem';
import { useApp } from '../../state/AppProvider';
import { colors, spacing, typography } from '../../theme';
import { formatMl } from '../../utils/format';

export default function AguaScreen() {
  const { totalMl, goalMl, percent, sortedWater, addWater } = useApp();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader title="Água" subtitle="Sua hidratação, no seu ritmo." />

        <View style={[styles.summary, styles.paddedBlock]}>
          <Text style={styles.summaryValue}>{`${formatMl(totalMl)} ml`}</Text>
          <Text style={styles.summaryGoal}>{`de ${formatMl(goalMl)} ml`}</Text>
          <Text style={styles.summaryPercent}>{`${percent}% da meta`}</Text>
        </View>

        <View style={[styles.section, styles.paddedBlock]}>
          <Text style={styles.sectionTitle}>Registrar água</Text>
          <View style={styles.shortcutsRow}>
            <PrimaryButton
              label="+200 ml"
              variant="softBlue"
              size="sm"
              style={styles.shortcutButton}
              onPress={() => addWater(200)}
            />
            <PrimaryButton
              label="+300 ml"
              variant="softBlue"
              size="sm"
              style={styles.shortcutButton}
              onPress={() => addWater(300)}
            />
            <PrimaryButton
              label="+500 ml"
              variant="softBlue"
              size="sm"
              style={styles.shortcutButton}
              onPress={() => addWater(500)}
            />
          </View>
        </View>

        <View style={[styles.section, styles.paddedBlock]}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Histórico de hoje</Text>
            <Text style={styles.historyCount}>
              {`${sortedWater.length} ${sortedWater.length === 1 ? 'registro' : 'registros'}`}
            </Text>
          </View>

          {sortedWater.length === 0 ? (
            <EmptyState
              title="Nenhum registro ainda"
              message="Toque em +200 ml para começar."
              icon="water"
            />
          ) : (
            <View style={styles.list}>
              {sortedWater.map((log) => (
                <WaterLogItem
                  key={log.id}
                  volumeMl={log.volumeMl}
                  time={log.time}
                />
              ))}
            </View>
          )}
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
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  paddedBlock: {
    paddingHorizontal: spacing.xl,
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
