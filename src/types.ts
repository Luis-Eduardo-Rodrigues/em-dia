// Tipos principais compartilhados entre telas, componentes e estado

export type WaterLog = {
  id: string;
  volumeMl: number;
  time: string; // formato "HH:MM"
};

export type Medicine = {
  id: string;
  name: string;
  dose: string;
  quantity: string;
  time: string; // formato "HH:MM"
  taken: boolean;
};
