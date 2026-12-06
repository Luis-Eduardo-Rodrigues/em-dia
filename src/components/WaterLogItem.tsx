import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type WaterLogItemProps = {
  volumeMl: number;
  time: string;
};

// STUB: será implementado pelo Keven na Rodada R1
export default function WaterLogItem({ volumeMl, time }: WaterLogItemProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{`TODO WaterLogItem ${volumeMl} ml ${time}`}</Text>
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
