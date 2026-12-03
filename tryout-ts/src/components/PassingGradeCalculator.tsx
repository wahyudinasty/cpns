import { useMemo, useState } from 'react';
import { SUBTEST_COLOR, SUBTESTS } from '../data/content';
import { DEFAULT_SCORES, clampScore, evaluate, parseScore, type Scores } from '../lib/passingGrade';
import type { Subtest, SubtestCode } from '../types';
import { Icon, SectionHead } from './ui';

interface ScoreFieldProps {
  subtest: Subtest;
  value: number;
  /** Teks mentah di kotak angka (boleh sementara tidak valid saat diketik). */
  draft: string;
  onDraft: (raw: string) => void;
  onCommit: () => void;
  onSlide: (value: number) => void;
}

function ScoreField({ subtest: s, value, draft, onDraft, onCommit, onSlide }: ScoreFieldProps) {
  const id = `${s.code}N`;
  return (
    <div className="field">
      <label htmlFor={id}>
        {s.label} <span>maks {s.max} · ambang {s.passingGrade}</span>
      </label>
      <div className="field-row">
        <input
          type="range"
          min={s.min} max={s.max} step={s.step}
          value={value}
          aria-label={`Geser skor ${s.label}`}
          onChange={(e) => onSlide(Number(e.target.value))}
        />
        <input
          type="number" id={id}
          min={s.min} max={s.max} step={s.step}
          value={draft}
          onChange={(e) => onDraft(e.target.value)}
          onBlur={onCommit}
        />
      </div>
    </div>
  );
}

export function PassingGradeCalculator() {
  const [drafts, setDrafts] = useState<Record<SubtestCode, string>>({
    twk: String(DEFAULT_SCORES.twk),
    tiu: String(DEFAULT_SCORES.tiu),
    tkp: String(DEFAULT_SCORES.tkp),
  });

  // Skor efektif selalu dihitung dari draft yang sudah di-clamp.
  const scores = useMemo<Scores>(() => {
    const out = { ...DEFAULT_SCORES };
    for (const s of SUBTESTS) out[s.code] = parseScore(s, drafts[s.code]);
    return out;
  }, [drafts]);

  const result = useMemo(() => evaluate(scores), [scores]);

  const setDraft = (code: SubtestCode, raw: string) => setDrafts((d) => ({ ...d, [code]: raw }));

  return (
    <section id="cek-pg" className="pg-sec">
      <div className="wrap">
        <SectionHead
          center
          pill={{ icon: 'calculator', label: 'Cek Passing Grade' }}
          title="Sudah lolos ambang batas"
          accent="atau belum?"
          lead="Masukkan skor try out terakhirmu. Kalkulator langsung mengecek ketiga subtes."
        />
        <div className="calc">
          <form className="calc-form" onSubmit={(e) => e.preventDefault()}>
            {SUBTESTS.map((s) => (
              <ScoreField
                key={s.code}
                subtest={s}
                value={scores[s.code]}
                draft={drafts[s.code]}
                onDraft={(raw) => setDraft(s.code, raw)}
                onCommit={() => setDraft(s.code, String(scores[s.code]))}
                onSlide={(v) => setDraft(s.code, String(clampScore(s, v)))}
              />
            ))}
            <p className="calc-note">
              Skor TWK dan TIU kelipatan 5. Skor TKP minimal 45 karena setiap soal bernilai paling rendah 1.
            </p>
          </form>

          <div className="calc-res" aria-live="polite">
            <div className="res-total"><b>{result.total}</b><span>/ {result.maxTotal}</span></div>
            <span className={`verdict ${result.passed ? 'ok' : 'no'}`}>
              {result.passed
                ? <><Icon name="check-circle-fill" /> Lolos passing grade</>
                : <><Icon name="x-circle-fill" /> Belum lolos</>}
            </span>
            {result.subtests.map((r) => (
              <div className="res-row" key={r.code}>
                <b>{r.label}</b>
                <div className="res-bar">
                  <i style={{ width: `${(r.score / r.max) * 100}%`, background: r.passed ? SUBTEST_COLOR[r.code] : 'var(--red)' }} />
                  <em style={{ left: `${r.pgPercent}%` }} />
                </div>
                <span className={`st ${r.passed ? 'ok' : 'no'}`}>
                  {r.passed ? 'LOLOS' : `KURANG ${r.shortfall}`}
                </span>
              </div>
            ))}
            <p className="advice j">{result.advice}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
