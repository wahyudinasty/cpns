const DAY_MS = 86_400_000;

/** Sisa hari (dibulatkan ke atas) menuju `target`. Bisa 0 atau negatif bila sudah lewat. */
export function daysUntil(target: string | Date, now: Date = new Date()): number {
  const t = typeof target === 'string' ? Date.parse(target) : target.getTime();
  return Math.ceil((t - now.getTime()) / DAY_MS);
}

/** Format detik menjadi HH:MM:SS. */
export function formatHms(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}
