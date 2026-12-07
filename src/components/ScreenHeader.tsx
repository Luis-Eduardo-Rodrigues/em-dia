import { StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../theme';

type ScreenHeaderProps = {
  title: string;
  subtitle: string;
};

export default function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>

      <Text style={styles.subtitle}>
        {subtitle}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
  },
  title: {
    fontFamily: typography.bold,
    fontSize: 28,
    color: colors.textPrimary,
    lineHeight: 39,
  },
  subtitle: {
    fontFamily: typography.regular,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginTop: 5,
  },
});