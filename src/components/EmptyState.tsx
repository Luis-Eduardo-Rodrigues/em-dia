import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';
import AppIcon from './AppIcon';

type EmptyStateProps = {
  title: string;
  message: string;
  icon?: 'water' | 'pill';
};

export default function EmptyState({ title, message, icon = 'water' }: EmptyStateProps) {
  const isPill = icon === 'pill';

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconContainer,
          isPill ? styles.pillIconContainer : styles.waterIconContainer,
        ]}
      >
        <AppIcon
          name={icon}
          size={22}
          color={isPill ? colors.green : colors.blue}
        />
      </View>
      <Text style={styles.title} accessibilityRole="text">
        {title}
      </Text>
      <Text style={styles.message} accessibilityRole="text">
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waterIconContainer: {
    backgroundColor: colors.blueLight,
  },
  pillIconContainer: {
    backgroundColor: colors.greenLight,
  },
  title: {
    fontFamily: typography.semibold,
    fontSize: 15,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  message: {
    fontFamily: typography.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
