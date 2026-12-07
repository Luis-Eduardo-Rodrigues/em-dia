import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';
import { formatMl } from '../utils/format';
import AppIcon from './AppIcon';

type WaterLogItemProps = {
  volumeMl: number;
  time: string;
};

export default function WaterLogItem({ volumeMl, time }: WaterLogItemProps) {
  return (
    <View
      style={styles.container}
      accessibilityLabel={`${formatMl(volumeMl)} mililitros às ${time}`}
    >
      <View style={styles.iconContainer}>
        <AppIcon name="water" size={18} color={colors.blue} />
      </View>

      <Text style={styles.volume}>
        {`${formatMl(volumeMl)} ml`}
      </Text>

      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: 10,
  },
  iconContainer: {
    width: 32,
    height: 32,
    backgroundColor: colors.blueLight,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  volume: {
    flex: 1,
    fontFamily: typography.medium,
    fontSize: 14,
    color: colors.textPrimary,
  },
  time: {
    fontFamily: typography.regular,
    fontSize: 12,
    color: colors.textSecondary,
  },
});