/** Kode subtes SKD CPNS. */
export type SubtestCode = 'twk' | 'tiu' | 'tkp';

/** Nama ikon Bootstrap Icons (tanpa prefix "bi-"). */
export type IconName = string;

export interface Subtest {
  code: SubtestCode;
  label: string;          // "TWK"
  name: string;           // "Wawasan Kebangsaan"
  questions: number;      // jumlah soal
  scoring: string;        // aturan skor per soal
  min: number;            // skor minimal yang mungkin
  max: number;            // skor maksimal
  passingGrade: number;   // ambang batas
  step: number;           // kelipatan skor
}

export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
  badge?: string;
}

export interface IconCard {
  icon: IconName;
  title: string;
  text: string;
}

export interface TimeSlot {
  label: string;
  description: string;
  minutes: number;
  color: string; // CSS color / var
}

export type PlanCell =
  | { kind: 'check' }
  | { kind: 'cross' }
  | { kind: 'limited'; text: string }
  | { kind: 'strong'; text: string };

export interface PlanFeature {
  feature: string;
  free: PlanCell;
  premium: PlanCell;
}

export interface Plan {
  id: 'free' | 'premium';
  name: string;
  price: string;
  period?: string;
  note: string;
  badge?: string;
  cta: { label: string; href: string; variant: 'sky' | 'white' };
}

export interface Step {
  no: string;
  icon: IconName;
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  icon: IconName;
  href: string;
}

/** Hasil pengecekan passing grade satu subtes. */
export interface SubtestResult {
  code: SubtestCode;
  label: string;
  score: number;
  max: number;
  passingGrade: number;
  passed: boolean;
  shortfall: number; // 0 jika lolos
  percent: number;   // 0..100 (porsi dari skor maks)
  pgPercent: number; // posisi garis ambang batas
}

export interface PassingGradeResult {
  total: number;
  maxTotal: number;
  passed: boolean;
  subtests: SubtestResult[];
  failed: string[];
  advice: string;
}
