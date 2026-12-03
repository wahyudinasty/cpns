import { describe, expect, it } from 'vitest';
import { SUBTESTS } from '../data/content';
import { DEFAULT_SCORES, clampScore, evaluate, joinNames, parseScore } from './passingGrade';
import { daysUntil, formatHms } from './time';

const [TWK, , TKP] = SUBTESTS as [typeof SUBTESTS[0], typeof SUBTESTS[0], typeof SUBTESTS[0]];

describe('passing grade', () => {
  it('default scores: total 332, gagal di TIU kurang 5', () => {
    const r = evaluate(DEFAULT_SCORES);
    expect(r.total).toBe(332);
    expect(r.maxTotal).toBe(550);
    expect(r.passed).toBe(false);
    expect(r.failed).toEqual(['TIU']);
    expect(r.subtests.find((s) => s.code === 'tiu')?.shortfall).toBe(5);
    expect(r.advice).toContain('Fokus latihan di TIU');
  });

  it('lolos tepat di ambang batas', () => {
    const r = evaluate({ twk: 65, tiu: 80, tkp: 166 });
    expect(r.passed).toBe(true);
    expect(r.total).toBe(311);
  });

  it('beberapa subtes gagal digabung dengan "dan"', () => {
    const r = evaluate({ twk: 60, tiu: 75, tkp: 200 });
    expect(r.failed).toEqual(['TWK', 'TIU']);
    expect(joinNames(r.failed)).toBe('TWK dan TIU');
  });

  it('clamp ke rentang subtes (TKP minimal 45)', () => {
    expect(clampScore(TKP, 10)).toBe(45);
    expect(clampScore(TKP, 999)).toBe(225);
    expect(clampScore(TWK, -5)).toBe(0);
    expect(parseScore(TWK, '')).toBe(0);
    expect(parseScore(TWK, 'abc')).toBe(0);
  });

  it('persentase garis ambang batas sesuai situs asli', () => {
    const r = evaluate(DEFAULT_SCORES);
    expect(r.subtests.map((s) => s.pgPercent)).toEqual([43.3, 45.7, 73.8]);
  });
});

describe('time helpers', () => {
  it('formatHms', () => {
    expect(formatHms(6000)).toBe('01:40:00');
    expect(formatHms(5999)).toBe('01:39:59');
    expect(formatHms(-3)).toBe('00:00:00');
  });

  it('daysUntil', () => {
    const now = new Date('2026-11-18T12:00:00+07:00');
    expect(daysUntil('2026-11-20T00:00:00+07:00', now)).toBe(2);
    expect(daysUntil('2026-11-20T00:00:00+07:00', new Date('2026-12-03T00:00:00+07:00'))).toBeLessThanOrEqual(0);
  });
});
