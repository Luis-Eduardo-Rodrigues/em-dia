import {
  Check,
  Clock,
  Droplet,
  Home,
  Pill,
  Plus,
  Sun,
  type LucideIcon,
} from 'lucide-react-native';
import { colors } from '../theme';

export type AppIconName =
  | 'home'
  | 'water'
  | 'pill'
  | 'plus'
  | 'check'
  | 'clock'
  | 'sun';

type AppIconProps = {
  name: AppIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
};

// Mapeamento dos nomes internos para os ícones da biblioteca lucide-react-native
const ICON_MAP: Record<AppIconName, LucideIcon> = {
  home: Home,
  water: Droplet,
  pill: Pill,
  plus: Plus,
  check: Check,
  clock: Clock,
  sun: Sun,
};

export default function AppIcon({
  name,
  size = 20,
  color = colors.textPrimary,
  strokeWidth = 1.75,
}: AppIconProps) {
  const IconComponent = ICON_MAP[name];
  return <IconComponent size={size} color={color} strokeWidth={strokeWidth} />;
}
