import { StyleSheet, Text, View } from 'react-native';
import { colors, typography } from '../theme';
import AppIcon from './AppIcon';

type InfoNoteProps = {
  text: string;
  showCheckIcon?: boolean;
};

export default function InfoNote({ text, showCheckIcon = false }: InfoNoteProps) {
  return (
    <View style={styles.container}>
      {showCheckIcon && (
        <AppIcon name="check" size={20} color={colors.textPrimary} />
      )}

      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingHorizontal: 24,
  },
  text: {
    flex: 1,
    fontFamily: typography.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
});