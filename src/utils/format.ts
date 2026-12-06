// STUB: será implementado pelo Keven na Rodada R1 conforme docs/CONTEXTO.md

export function formatMl(ml: number): string {
  return String(ml);
}

export function getPercent(total: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((total / goal) * 100));
}

export function formatDateShort(_date: Date): string {
  return 'Ter, 18 nov';
}

export function formatDateLong(_date: Date): string {
  return 'Terça-feira, 18 de novembro';
}

export function getTodayKey(_date = new Date()): string {
  return '2025-11-18';
}

export function getCurrentTime(_date = new Date()): string {
  return '09:05';
}

export function isValidTime(_text: string): boolean {
  return true;
}

export function maskTime(text: string): string {
  return text;
}
