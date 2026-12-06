// Tokens visuais do aplicativo EmDia (valores extraídos do Figma)

export const colors = {
  background: '#F9FBFB',
  surface: '#FFFFFF',
  border: '#E5ECEE',
  textPrimary: '#193139',
  textSecondary: '#667B82',
  green: '#137F77',
  greenLight: '#EAF6F2',
  greenSurface: '#F0F7F4',
  greenBadgeBg: '#DBEEE5',
  greenBadgeText: '#266B50',
  badgeNeutralBg: '#F0F4F4',
  blue: '#2375C9',
  blueLight: '#EDF5FD',
  blueTrack: '#D5E6F8',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const radius = {
  badge: 6,
  symbol: 10,
  symbolLg: 11,
  button: 12,
  tab: 12,
  progress: 10,
  card: 18,
} as const;

export const typography = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;
