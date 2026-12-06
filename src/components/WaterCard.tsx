import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type WaterCardProps = {
  totalMl: number;
  goalMl: number;
  onAdd: () => void;
};

// STUB: será implementado pelo Luis na Rodada R2
export default function WaterCard({ totalMl, goalMl, onAdd }: WaterCardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{`TODO WaterCard ${totalMl} / ${goalMl} ml`}</Text>
      <Pressable
        onPress={onAdd}
        accessibilityRole="button"
        accessibilityLabel="Registrar água"
        style={styles.button}
      >
        <Text style={styles.buttonText}>Registrar água (stub)</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.badgeNeutralBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  text: {
    fontFamily: typography.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
  button: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.button,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  buttonText: {
    fontFamily: typography.medium,
    fontSize: 13,
    color: colors.textPrimary,
  },
});
