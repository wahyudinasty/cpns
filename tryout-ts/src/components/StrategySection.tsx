import { EXAM, TIME_PLAN, TIPS } from '../data/content';
import { SectionHead } from './ui';

export function StrategySection() {
  const totalMinutes = TIME_PLAN.reduce((sum, t) => sum + t.minutes, 0);
  const secondsPerQuestion = Math.floor((EXAM.durationMinutes * 60) / EXAM.totalQuestions);

  return (
    <section id="strategi">
      <div className="wrap">
        <SectionHead
          pill={{ icon: 'lightbulb', label: 'Strategi' }}
          title={`Atur ${EXAM.durationMinutes} menit`}
          accent="dengan cerdas"
          lead={`Rata-rata kamu hanya punya sekitar ${secondsPerQuestion} detik per soal. Latih pembagian waktu di try out supaya tidak kehabisan waktu saat ujian sungguhan.`}
        />
        <div className="strat">
          <div className="time-card">
            <h3>Contoh pembagian waktu</h3>
            <p>Saran umum, sesuaikan dengan kekuatanmu masing-masing.</p>
            <div className="timebar" aria-hidden="true">
              {TIME_PLAN.map((t) => (
                <div key={t.label} style={{ width: `${(t.minutes / totalMinutes) * 100}%`, background: t.color }}>
                  {t.label}
                </div>
              ))}
            </div>
            <div className="time-legend">
              {TIME_PLAN.map((t) => (
                <div className="tl-row" key={t.label}>
                  <i style={{ background: t.color }} />
                  <span>{t.description}</span>
                  <span>{t.minutes} menit</span>
                </div>
              ))}
            </div>
            <p className="pace">
              Total <b>{totalMinutes} menit</b>. TKP biasanya lebih cepat dikerjakan, sehingga sisa waktu bisa dipakai
              untuk soal TIU yang butuh hitungan.
            </p>
          </div>
          <div className="tips">
            {TIPS.map((t) => (
              <div className="tip" key={t.title}>
                <h3>{t.title}</h3>
                <p className="j">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
