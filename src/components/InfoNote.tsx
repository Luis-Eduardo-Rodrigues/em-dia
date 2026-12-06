import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type InfoNoteProps = {
  text: string;
  showCheckIcon?: boolean;
};

// STUB: será implementado pelo Edmar na Rodada R1
export default function InfoNote({ text, showCheckIcon = false }: InfoNoteProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {`TODO InfoNote${showCheckIcon ? ' [check]' : ''}: ${text}`}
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
    fontSize: 12,
    color: colors.textSecondary,
  },
});
