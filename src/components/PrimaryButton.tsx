import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import AppIcon from './AppIcon';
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

type ButtonVariant = NonNullable<PrimaryButtonProps['variant']>;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.button,
  },
  medium: {
    minHeight: 44,
  },
  small: {
    minHeight: 40,
  },
  blue: {
    backgroundColor: colors.blue,
  },
  green: {
    backgroundColor: colors.green,
  },
  softBlue: {
    backgroundColor: colors.blueLight,
  },
  softGreen: {
    backgroundColor: colors.greenLight,
  },
  label: {
    fontFamily: typography.semibold,
    fontSize: 14,
    lineHeight: 20,
  },
  blueLabel: {
    color: colors.white,
  },
  greenLabel: {
    color: colors.white,
  },
  softBlueLabel: {
    color: colors.blue,
  },
  softGreenLabel: {
    color: colors.green,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
});

const variantStyles: Record<
  ButtonVariant,
  { container: ViewStyle; label: TextStyle; iconColor: string }
> = {
  blue: { container: styles.blue, label: styles.blueLabel, iconColor: colors.white },
  green: { container: styles.green, label: styles.greenLabel, iconColor: colors.white },
  softBlue: { container: styles.softBlue, label: styles.softBlueLabel, iconColor: colors.blue },
  softGreen: { container: styles.softGreen, label: styles.softGreenLabel, iconColor: colors.green },
};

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
  const selectedVariant = variantStyles[variant];

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.container,
        size === 'sm' ? styles.small : styles.medium,
        selectedVariant.container,
        style,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {icon ? <AppIcon name={icon} size={20} color={selectedVariant.iconColor} /> : null}
      <Text style={[styles.label, selectedVariant.label]}>{label}</Text>
    </Pressable>
  );
}
