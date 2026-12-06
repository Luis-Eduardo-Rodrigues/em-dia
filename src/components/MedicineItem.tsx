import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import type { Medicine } from '../types';

type MedicineItemProps = {
  medicine: Medicine;
  onMarkTaken: (id: string) => void;
};

// STUB: será implementado pelo Luis na Rodada R2
export default function MedicineItem({ medicine, onMarkTaken }: MedicineItemProps) {
  const statusLabel = medicine.taken ? 'tomado' : 'pendente';

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {`TODO MedicineItem ${medicine.name} · ${medicine.dose} · ${medicine.quantity} · ${medicine.time} (${statusLabel})`}
      </Text>
      {!medicine.taken && (
        <Pressable
          onPress={() => onMarkTaken(medicine.id)}
          accessibilityRole="button"
          accessibilityLabel={`Marcar ${medicine.name} como tomado`}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Marcar como tomado (stub)</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.badgeNeutralBg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.md,
    gap: spacing.sm,
  },
  text: {
    fontFamily: typography.regular,
    fontSize: 13,
    color: colors.textSecondary,
  },
  button: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.button,
    minHeight: 40,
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
