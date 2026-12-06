import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type StatusBadgeProps = {
  status: 'pending' | 'taken';
};

// STUB: será implementado pela Maria na Rodada R1
export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{`TODO StatusBadge ${status}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    backgroundColor: colors.badgeNeutralBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.badge,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  text: {
    fontFamily: typography.medium,
    fontSize: 11,
    color: colors.textSecondary,
  },
});
