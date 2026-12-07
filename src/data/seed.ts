import type { Medicine, WaterLog } from '../types';

export const USER_NAME = 'Marina';
export const DEFAULT_GOAL_ML = 2000;

export const seedWaterLogs: WaterLog[] = [
  {
    id: 'w1',
    volumeMl: 500,
    time: '12:00',
  },
  {
    id: 'w2',
    volumeMl: 200,
    time: '11:00',
  },
  {
    id: 'w3',
    volumeMl: 300,
    time: '09:00',
  },
  {
    id: 'w4',
    volumeMl: 200,
    time: '07:00',
  },
];

export const seedMedicines: Medicine[] = [
  {
    id: 'm1',
    name: 'Vitamina D',
    dose: '1.000 UI',
    quantity: '1 cápsula',
    time: '08:00',
    taken: true,
  },
  {
    id: 'm2',
    name: 'Losartana',
    dose: '50 mg',
    quantity: '1 comprimido',
    time: '14:00',
    taken: false,
  },
  {
    id: 'm3',
    name: 'Metformina',
    dose: '500 mg',
    quantity: '1 comprimido',
    time: '20:00',
    taken: false,
  },
];