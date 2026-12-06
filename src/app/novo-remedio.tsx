import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

// Tela simples da Rodada R0 (será implementada na R3)
export default function NovoRemedioScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Cadastro (em construção)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: typography.medium,
    fontSize: 16,
    color: colors.textSecondary,
  },
});
