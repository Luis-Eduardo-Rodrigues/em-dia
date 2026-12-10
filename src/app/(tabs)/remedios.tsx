import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EmptyState from '../../components/EmptyState';
import InfoNote from '../../components/InfoNote';
import MedicineItem from '../../components/MedicineItem';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';
import { useApp } from '../../state/AppProvider';
import { colors, spacing } from '../../theme';

export default function RemediosScreen() {
  const { sortedMedicines, medicines, takenCount, markTaken } = useApp();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          title="Remédios"
          subtitle={`Hoje · ${takenCount} de ${medicines.length} tomados`}
        />

        <View style={[styles.list, styles.paddedBlock]}>
          {sortedMedicines.length === 0 ? (
            <EmptyState
              title="Nenhum remédio cadastrado"
              message="Toque em Adicionar remédio para começar."
              icon="pill"
            />
          ) : (
            sortedMedicines.map((medicine) => (
              <MedicineItem
                key={medicine.id}
                medicine={medicine}
                onMarkTaken={markTaken}
              />
            ))
          )}
        </View>

        <View style={styles.paddedBlock}>
          <PrimaryButton
            label="Adicionar remédio"
            icon="plus"
            variant="softGreen"
            onPress={() => router.push('/novo-remedio')}
          />
        </View>

        <InfoNote text="Dados fictícios. O EmDia não recomenda remédios ou doses; apenas registra o que você informa." />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  paddedBlock: {
    paddingHorizontal: spacing.xl,
  },
  list: {
    gap: 10,
  },
});
