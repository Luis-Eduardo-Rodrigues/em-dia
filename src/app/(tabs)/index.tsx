import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeHeader from '../../components/HomeHeader';
import InfoNote from '../../components/InfoNote';
import MedicineItem from '../../components/MedicineItem';
import WaterCard from '../../components/WaterCard';
import { colors, spacing, typography } from '../../theme';
import type { Medicine } from '../../types';

// Dados fixos da Rodada R0 (serão substituídos pelo AppProvider na R2)
const FIXED_NEXT_MEDICINE: Medicine = {
  id: 'm2',
  name: 'Losartana',
  dose: '50 mg',
  quantity: '1 comprimido',
  time: '14:00',
  taken: false,
};

export default function HomeScreen() {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader name="Marina" dateLabel="Ter, 18 nov" />

        <WaterCard
          totalMl={1200}
          goalMl={2000}
          onAdd={() => console.log('Registrar água (+200 ml)')}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Próximo remédio</Text>
          <MedicineItem
            medicine={FIXED_NEXT_MEDICINE}
            onMarkTaken={(id) => console.log('Marcar remédio como tomado:', id)}
          />
        </View>

        <InfoNote
          showCheckIcon
          text="Metas e horários informados por você. Seus registros, todos em um só lugar."
        />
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
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontFamily: typography.semibold,
    fontSize: 16,
    color: colors.textPrimary,
  },
});
