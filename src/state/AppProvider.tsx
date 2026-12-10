import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { AppState } from 'react-native';
import {
  DEFAULT_GOAL_ML,
  seedMedicines,
  seedWaterLogs,
} from '../data/seed';
import type { Medicine, WaterLog } from '../types';
import { getCurrentTime, getPercent, getTodayKey } from '../utils/format';
import { loadState, saveState } from './storage';

type NewMedicineInput = {
  name: string;
  dose: string;
  quantity: string;
  time: string;
};

type AppContextValue = {
  waterLogs: WaterLog[];
  medicines: Medicine[];
  goalMl: number;
  loaded: boolean;
  totalMl: number;
  percent: number;
  remainingMl: number;
  sortedWater: WaterLog[];
  sortedMedicines: Medicine[];
  takenCount: number;
  nextMedicine: Medicine | null;
  addWater: (ml: number) => void;
  addMedicine: (input: NewMedicineInput) => void;
  markTaken: (id: string) => void;
  resetDay: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

function createUniqueId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [dayKey, setDayKey] = useState<string>(() => getTodayKey());
  const [waterLogs, setWaterLogs] = useState<WaterLog[]>([]);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loaded, setLoaded] = useState<boolean>(false);
  const goalMl = DEFAULT_GOAL_ML;

  // Reinicia registros do dia mantendo a lista de remédios cadastrados
  const resetDay = useCallback(() => {
    setWaterLogs([]);
    setMedicines((prev) => prev.map((med) => ({ ...med, taken: false })));
    setDayKey(getTodayKey());
  }, []);

  // Carrega o estado salvo ao abrir o app e verifica se houve virada de dia
  useEffect(() => {
    let active = true;

    async function hydrate() {
      const today = getTodayKey();
      const saved = await loadState();

      if (!active) {
        return;
      }

      if (!saved) {
        setDayKey(today);
        setWaterLogs(seedWaterLogs);
        setMedicines(seedMedicines);
      } else if (saved.dayKey !== today) {
        // Virada de dia: zera a água e volta todos os remédios para pendente
        setDayKey(today);
        setWaterLogs([]);
        setMedicines(saved.medicines.map((med) => ({ ...med, taken: false })));
      } else {
        setDayKey(saved.dayKey);
        setWaterLogs(saved.waterLogs);
        setMedicines(saved.medicines);
      }

      setLoaded(true);
    }

    hydrate();

    return () => {
      active = false;
    };
  }, []);

  // Salva automaticamente sempre que os dados mudarem após o carregamento inicial
  useEffect(() => {
    if (!loaded) {
      return;
    }

    saveState({ dayKey, waterLogs, medicines });
  }, [dayKey, waterLogs, medicines, loaded]);

  // Verifica virada de dia quando o aplicativo volta ao primeiro plano
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        const today = getTodayKey();
        if (today !== dayKey) {
          resetDay();
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, [dayKey, resetDay]);

  const addWater = useCallback((ml: number) => {
    const newLog: WaterLog = {
      id: createUniqueId('w'),
      volumeMl: ml,
      time: getCurrentTime(),
    };
    setWaterLogs((prev) => [newLog, ...prev]);
  }, []);

  const addMedicine = useCallback((input: NewMedicineInput) => {
    const newMedicine: Medicine = {
      id: createUniqueId('m'),
      name: input.name,
      dose: input.dose,
      quantity: input.quantity,
      time: input.time,
      taken: false,
    };
    setMedicines((prev) => [...prev, newMedicine]);
  }, []);

  const markTaken = useCallback((id: string) => {
    setMedicines((prev) =>
      prev.map((med) => (med.id === id ? { ...med, taken: true } : med))
    );
  }, []);

  // Valores derivados memorizados para as telas
  const totalMl = useMemo(
    () => waterLogs.reduce((sum, item) => sum + item.volumeMl, 0),
    [waterLogs]
  );

  const percent = useMemo(() => getPercent(totalMl, goalMl), [totalMl, goalMl]);

  const remainingMl = useMemo(
    () => Math.max(0, goalMl - totalMl),
    [goalMl, totalMl]
  );

  const sortedWater = useMemo(
    () => [...waterLogs].sort((a, b) => b.time.localeCompare(a.time)),
    [waterLogs]
  );

  const sortedMedicines = useMemo(
    () => [...medicines].sort((a, b) => a.time.localeCompare(b.time)),
    [medicines]
  );

  const takenCount = useMemo(
    () => medicines.filter((med) => med.taken).length,
    [medicines]
  );

  const nextMedicine = useMemo(
    () => sortedMedicines.find((med) => !med.taken) ?? null,
    [sortedMedicines]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      waterLogs,
      medicines,
      goalMl,
      loaded,
      totalMl,
      percent,
      remainingMl,
      sortedWater,
      sortedMedicines,
      takenCount,
      nextMedicine,
      addWater,
      addMedicine,
      markTaken,
      resetDay,
    }),
    [
      waterLogs,
      medicines,
      goalMl,
      loaded,
      totalMl,
      percent,
      remainingMl,
      sortedWater,
      sortedMedicines,
      takenCount,
      nextMedicine,
      addWater,
      addMedicine,
      markTaken,
      resetDay,
    ]
  );

  // Não renderiza a árvore raiz antes do carregamento do AsyncStorage
  if (!loaded) {
    return null;
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro de um AppProvider.');
  }
  return context;
}
