import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { formatMl, getPercent } from '../utils/format';
import AppIcon from './AppIcon';
import PrimaryButton from './PrimaryButton';

type WaterCardProps = {
  totalMl: number;
  goalMl: number;
  onAdd: () => void;
};

export default function WaterCard({ totalMl, goalMl, onAdd }: WaterCardProps) {
  const percent = getPercent(totalMl, goalMl);
  const remainingMl = Math.max(0, goalMl - totalMl);
  const goalReached = totalMl >= goalMl;

  return (
    <View style={styles.card}>
      <View style={styles.titleRow}>
        <AppIcon name="water" size={22} color={colors.blue} />
        <Text style={styles.title}>Água de hoje</Text>
      </View>

      <View style={styles.consumptionRow}>
        <Text style={styles.totalValue}>{formatMl(totalMl)}</Text>
        <Text style={styles.goalValue}>{`/ ${formatMl(goalMl)} ml`}</Text>
      </View>

      <View
        style={styles.progressTrack}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Progresso da meta diária de água"
        accessibilityValue={{ min: 0, max: 100, now: percent }}
      >
        <View style={[styles.progressFill, { width: `${percent}%` }]} />
      </View>

      <Text style={styles.statusText}>
        {goalReached
          ? 'Meta do dia atingida'
          : `${percent}% da meta · faltam ${formatMl(remainingMl)} ml`}
      </Text>

      <PrimaryButton
        label="Registrar água"
        icon="plus"
        variant="blue"
        onPress={onAdd}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.blueLight,
    borderRadius: radius.card,
    padding: 18,
    gap: spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    fontFamily: typography.semibold,
    fontSize: 15,
    color: colors.blue,
  },
  consumptionRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
  },
  totalValue: {
    fontFamily: typography.semibold,
    fontSize: 30,
    color: colors.blue,
  },
  goalValue: {
    fontFamily: typography.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
  progressTrack: {
    height: 7,
    borderRadius: radius.progress,
    backgroundColor: colors.blueTrack,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.progress,
    backgroundColor: colors.blue,
  },
  statusText: {
    fontFamily: typography.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
