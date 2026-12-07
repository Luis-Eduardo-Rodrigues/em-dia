const diasCurtos = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const diasLongos = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
];

const mesesCurtos = [
  'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
  'jul', 'ago', 'set', 'out', 'nov', 'dez',
];

const mesesLongos = [
  'janeiro', 'fevereiro', 'março', 'abril',
  'maio', 'junho', 'julho', 'agosto',
  'setembro', 'outubro', 'novembro', 'dezembro',
];

export function formatMl(ml: number): string {
  return ml.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function getPercent(total: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((total / goal) * 100));
}

export function formatDateShort(date: Date): string {
  const dia = diasCurtos[date.getDay()];
  const mes = mesesCurtos[date.getMonth()];
  return `${dia}, ${date.getDate()} ${mes}`;
}

export function formatDateLong(date: Date): string {
  const dia = diasLongos[date.getDay()];
  const mes = mesesLongos[date.getMonth()];
  return `${dia}, ${date.getDate()} de ${mes}`;
}

export function getTodayKey(date = new Date()): string {
  const ano = date.getFullYear();
  const mes = String(date.getMonth() + 1).padStart(2, '0');
  const dia = String(date.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function getCurrentTime(date = new Date()): string {
  const horas = String(date.getHours()).padStart(2, '0');
  const minutos = String(date.getMinutes()).padStart(2, '0');
  return `${horas}:${minutos}`;
}

export function isValidTime(text: string): boolean {
  const formatoValido = /^\d{2}:\d{2}$/.test(text);
  if (!formatoValido) return false;

  const [horas, minutos] = text.split(':').map(Number);
  return horas >= 0 && horas <= 23 && minutos >= 0 && minutos <= 59;
}

export function maskTime(text: string): string {
  const numeros = text.replace(/\D/g, '').slice(0, 4);

  if (numeros.length <= 2) return numeros;

  return `${numeros.slice(0, 2)}:${numeros.slice(2)}`;
}