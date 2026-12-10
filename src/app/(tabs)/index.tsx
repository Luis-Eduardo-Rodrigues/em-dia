import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EmptyState from '../../components/EmptyState';
import HomeHeader from '../../components/HomeHeader';
import InfoNote from '../../components/InfoNote';
import MedicineItem from '../../components/MedicineItem';
import WaterCard from '../../components/WaterCard';
import { USER_NAME } from '../../data/seed';
import { useApp } from '../../state/AppProvider';
import { colors, spacing, typography } from '../../theme';
import { formatDateShort } from '../../utils/format';

export default function HomeScreen() {
  const { totalMl, goalMl, nextMedicine, addWater, markTaken } = useApp();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader name={USER_NAME} dateLabel={formatDateShort(new Date())} />

        <View style={styles.paddedBlock}>
          <WaterCard
            totalMl={totalMl}
            goalMl={goalMl}
            onAdd={() => addWater(200)}
          />
        </View>

        <View style={[styles.section, styles.paddedBlock]}>
          <Text style={styles.sectionTitle}>Próximo remédio</Text>
          {nextMedicine ? (
            <MedicineItem medicine={nextMedicine} onMarkTaken={markTaken} />
          ) : (
            <EmptyState
              title="Tudo certo por hoje"
              message="Nenhum remédio pendente."
              icon="pill"
            />
          )}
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
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  paddedBlock: {
    paddingHorizontal: spacing.xl,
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
