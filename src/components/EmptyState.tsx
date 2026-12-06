import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type EmptyStateProps = {
  title: string;
  message: string;
  icon?: 'water' | 'pill';
};

// STUB: será implementado pelo Antonio na Rodada R1
export default function EmptyState({ title, message, icon = 'water' }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{`TODO EmptyState (${icon}): ${title} — ${message}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.badgeNeutralBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.button,
    padding: spacing.md,
  },
  text: {
    fontFamily: typography.regular,
    fontSize: 13,
    color: colors.textSecondary,
  },
});
