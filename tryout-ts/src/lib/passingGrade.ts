import { SUBTESTS } from '../data/content';
import type { PassingGradeResult, Subtest, SubtestCode, SubtestResult } from '../types';

export type Scores = Record<SubtestCode, number>;

/** Skor contoh awal kalkulator (sama dengan situs asli). */
export const DEFAULT_SCORES: Scores = { twk: 85, tiu: 75, tkp: 172 };

/** Batasi nilai ke rentang [min, max] milik subtes; NaN dianggap 0. */
export function clampScore(subtest: Subtest, value: number): number {
  const v = Number.isFinite(value) ? Math.trunc(value) : 0;
  return Math.min(subtest.max, Math.max(subtest.min, v));
}

/** Ubah teks input menjadi skor valid. */
export function parseScore(subtest: Subtest, raw: string): number {
  return clampScore(subtest, parseInt(raw, 10));
}

function toPercent(value: number, max: number): number {
  return Math.round((value / max) * 1000) / 10;
}

/** Gabungkan daftar nama: ["TWK","TIU"] -> "TWK dan TIU". */
export function joinNames(names: readonly string[]): string {
  return names.join(' dan ');
}

/** Hitung status passing grade SKD untuk ketiga subtes. */
export function evaluate(scores: Scores, subtests: readonly Subtest[] = SUBTESTS): PassingGradeResult {
  const results: SubtestResult[] = subtests.map((s) => {
    const score = clampScore(s, scores[s.code]);
    const passed = score >= s.passingGrade;
    return {
      code: s.code,
      label: s.label,
      score,
      max: s.max,
      passingGrade: s.passingGrade,
      passed,
      shortfall: passed ? 0 : s.passingGrade - score,
      percent: toPercent(score, s.max),
      pgPercent: toPercent(s.passingGrade, s.max),
    };
  });

  const total = results.reduce((sum, r) => sum + r.score, 0);
  const maxTotal = subtests.reduce((sum, s) => sum + s.max, 0);
  const failed = results.filter((r) => !r.passed).map((r) => r.label);
  const passed = failed.length === 0;

  const advice = passed
    ? 'Ketiga subtes sudah di atas ambang batas. Terus naikkan total skormu agar bisa bersaing di peringkat formasi pilihan.'
    : `Fokus latihan di ${joinNames(failed)}. Satu subtes di bawah ambang batas sudah membuat hasil SKD tidak lolos.`;

  return { total, maxTotal, passed, subtests: results, failed, advice };
}
