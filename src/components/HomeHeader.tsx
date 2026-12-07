import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';
import AppIcon from './AppIcon';

type HomeHeaderProps = {
  name: string;
  dateLabel: string;
};

export default function HomeHeader({ name, dateLabel }: HomeHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.brand}>EmDia</Text>
        <Text style={styles.date}>{dateLabel}</Text>
      </View>

      <View style={styles.greetingRow}>
        <Text style={styles.greeting}>{`Olá, ${name}`}</Text>
        <AppIcon name="sun" size={26} color={colors.textPrimary} />
      </View>

      <Text style={styles.subtitle}>Um cuidado de cada vez.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontFamily: typography.semibold,
    fontSize: 16,
    color: colors.green,
  },
  date: {
    fontFamily: typography.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 5,
  },
  greeting: {
    fontFamily: typography.bold,
    fontSize: 28,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: typography.regular,
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 5,
  },
});