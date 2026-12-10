import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, typography } from '../theme';
import type { Medicine } from '../types';
import AppIcon from './AppIcon';
import PrimaryButton from './PrimaryButton';
import StatusBadge from './StatusBadge';

type MedicineItemProps = {
  medicine: Medicine;
  onMarkTaken: (id: string) => void;
};

export default function MedicineItem({ medicine, onMarkTaken }: MedicineItemProps) {
  const statusText = medicine.taken ? 'tomado' : 'pendente';
  const summaryLabel = `${medicine.name}, ${medicine.dose}, ${medicine.quantity}, ${medicine.time}, ${statusText}`;

  return (
    <View
      style={[styles.card, medicine.taken && styles.cardTaken]}
      accessibilityLabel={summaryLabel}
    >
      <View style={styles.infoRow} accessible accessibilityLabel={summaryLabel}>
        <View style={styles.symbol}>
          <AppIcon name="pill" size={20} color={colors.green} />
        </View>

        <View style={styles.details}>
          <Text style={styles.name}>{medicine.name}</Text>
          <Text style={styles.dose}>{`${medicine.dose} · ${medicine.quantity}`}</Text>
          <Text style={styles.time}>{medicine.time}</Text>
        </View>

        <StatusBadge status={medicine.taken ? 'taken' : 'pending'} />
      </View>

      {!medicine.taken && (
        <PrimaryButton
          label="Marcar como tomado"
          icon="check"
          variant="green"
          size="sm"
          onPress={() => onMarkTaken(medicine.id)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  cardTaken: {
    backgroundColor: colors.greenSurface,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  symbol: {
    width: 34,
    height: 34,
    borderRadius: radius.symbolLg,
    backgroundColor: colors.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  details: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontFamily: typography.semibold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  dose: {
    fontFamily: typography.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
  time: {
    fontFamily: typography.medium,
    fontSize: 12,
    color: colors.green,
  },
});
