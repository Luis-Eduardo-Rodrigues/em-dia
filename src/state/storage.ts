import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Medicine, WaterLog } from '../types';

const STORAGE_KEY = '@emdia:v1';

export type SavedState = {
  dayKey: string;
  waterLogs: WaterLog[];
  medicines: Medicine[];
};

// Carrega o estado salvo localmente no aparelho
export async function loadState(): Promise<SavedState | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      typeof (parsed as SavedState).dayKey !== 'string' ||
      !Array.isArray((parsed as SavedState).waterLogs) ||
      !Array.isArray((parsed as SavedState).medicines)
    ) {
      return null;
    }

    return parsed as SavedState;
  } catch (error) {
    console.error('Erro ao carregar estado do AsyncStorage:', error);
    return null;
  }
}

// Salva o estado atual localmente no aparelho (offline)
export async function saveState(state: SavedState): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Erro ao salvar estado no AsyncStorage:', error);
  }
}
