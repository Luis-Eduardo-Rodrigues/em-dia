import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InfoNote from '../../components/InfoNote';
import MedicineItem from '../../components/MedicineItem';
import PrimaryButton from '../../components/PrimaryButton';
import ScreenHeader from '../../components/ScreenHeader';
import { colors, spacing } from '../../theme';
import type { Medicine } from '../../types';

// Dados fixos da Rodada R0 (serão substituídos pelo AppProvider na R2)
const FIXED_MEDICINES: Medicine[] = [
  {
    id: 'm1',
    name: 'Vitamina D',
    dose: '1.000 UI',
    quantity: '1 cápsula',
    time: '08:00',
    taken: true,
  },
  {
    id: 'm2',
    name: 'Losartana',
    dose: '50 mg',
    quantity: '1 comprimido',
    time: '14:00',
    taken: false,
  },
  {
    id: 'm3',
    name: 'Metformina',
    dose: '500 mg',
    quantity: '1 comprimido',
    time: '20:00',
    taken: false,
  },
];

export default function RemediosScreen() {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader title="Remédios" subtitle="Hoje · 1 de 3 tomados" />

        <View style={styles.list}>
          {FIXED_MEDICINES.map((medicine) => (
            <MedicineItem
              key={medicine.id}
              medicine={medicine}
              onMarkTaken={(id) => console.log('Marcar remédio como tomado:', id)}
            />
          ))}
        </View>

        <PrimaryButton
          label="Adicionar remédio"
          icon="plus"
          variant="softGreen"
          onPress={() => router.push('/novo-remedio')}
        />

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
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  list: {
    gap: 10,
  },
});
