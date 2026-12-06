import { StyleSheet, Text, View, type KeyboardTypeOptions } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  maxLength?: number;
  error?: string;
};

// STUB: será implementado pelo Edmar na Rodada R1
export default function TextField({
  label,
  value,
  placeholder,
  error,
}: TextFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {`TODO TextField ${label}: ${value || placeholder || ''}${error ? ` (${error})` : ''}`}
      </Text>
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
