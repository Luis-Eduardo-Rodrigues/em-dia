import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  icon?: 'plus' | 'check';
  variant?: 'blue' | 'green' | 'softBlue' | 'softGreen';
  size?: 'md' | 'sm';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  disabled?: boolean;
};

// STUB: será implementado pela Maria na Rodada R1
export default function PrimaryButton({
  label,
  onPress,
  icon,
  variant = 'blue',
  size = 'md',
  style,
  accessibilityLabel,
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      style={[styles.container, style]}
    >
      <Text style={styles.text}>
        {`TODO PrimaryButton (${variant}/${size}${icon ? `/${icon}` : ''}): ${label}`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.badgeNeutralBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.button,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: typography.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
});
