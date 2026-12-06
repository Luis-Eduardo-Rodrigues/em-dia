import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type HomeHeaderProps = {
  name: string;
  dateLabel: string;
};

// STUB: será implementado pelo Edmar na Rodada R1
export default function HomeHeader({ name, dateLabel }: HomeHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{`TODO HomeHeader: Olá, ${name} (${dateLabel})`}</Text>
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
    fontFamily: typography.medium,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
