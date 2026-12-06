import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type StatusBadgeProps = {
  status: 'pending' | 'taken';
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const isTaken = status === 'taken';

  return (
    <View
      accessible
      accessibilityLabel={isTaken ? 'Situação: Tomado' : 'Situação: Pendente'}
      style={[styles.container, isTaken ? styles.takenContainer : styles.pendingContainer]}
    >
      <Text style={[styles.text, isTaken ? styles.takenText : styles.pendingText]}>
        {isTaken ? 'Tomado' : 'Pendente'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    borderRadius: radius.badge,
    paddingHorizontal: 7,
    paddingVertical: spacing.xs,
  },
  pendingContainer: {
    backgroundColor: colors.badgeNeutralBg,
  },
  takenContainer: {
    backgroundColor: colors.greenBadgeBg,
  },
  text: {
    fontFamily: typography.medium,
    fontSize: 10,
  },
  pendingText: {
    color: colors.textSecondary,
  },
  takenText: {
    color: colors.greenBadgeText,
  },
});
