import type { ComponentProps } from 'react';
import type { Tabs } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../theme';
import AppIcon, { type AppIconName } from './AppIcon';

type BottomTabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

type TabConfig = {
  label: string;
  icon: AppIconName;
  activeBg: string;
  activeColor: string;
};

// Configuração visual de cada aba conforme a seção "BARRA INFERIOR" do CONTEXTO.md
const TAB_CONFIG: Record<string, TabConfig> = {
  index: {
    label: 'Início',
    icon: 'home',
    activeBg: colors.greenLight,
    activeColor: colors.green,
  },
  agua: {
    label: 'Água',
    icon: 'water',
    activeBg: colors.blueLight,
    activeColor: colors.blue,
  },
  remedios: {
    label: 'Remédios',
    icon: 'pill',
    activeBg: colors.greenLight,
    activeColor: colors.green,
  },
};

export default function BottomTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: spacing.sm + insets.bottom },
      ]}
    >
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const config = TAB_CONFIG[route.name];
          if (!config) {
            return null;
          }

          const isFocused = state.index === index;
          const { options } = descriptors[route.key];
          const label = options.title ?? config.label;
          const tintColor = isFocused ? config.activeColor : colors.textSecondary;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              onLongPress={onLongPress}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              accessibilityLabel={label}
              style={({ pressed }) => [
                styles.tab,
                isFocused && { backgroundColor: config.activeBg },
                pressed && styles.tabPressed,
              ]}
            >
              <AppIcon name={config.icon} size={22} color={tintColor} />
              <Text style={[styles.label, { color: tintColor }]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tab: {
    flex: 1,
    height: 56,
    borderRadius: radius.tab,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  tabPressed: {
    opacity: 0.85,
  },
  label: {
    fontFamily: typography.medium,
    fontSize: 11,
  },
});
