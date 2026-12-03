import { EXAM, RULES, SUBTESTS } from '../data/content';
import { Icon, SectionHead } from './ui';

export function RulesSection() {
  return (
    <section id="aturan" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <SectionHead
          pill={{ icon: 'journal-check', label: 'Aturan & Penilaian' }}
          title="Cara skor SKD"
          accent="dihitung"
          lead="Try out kami memakai aturan penilaian yang sama dengan SKD CPNS, jadi skor yang kamu dapat bisa langsung dibandingkan dengan ambang batas seleksi."
        />
        <div className="rules">
          <div>
            <div className="table-wrap">
              <table className="sc">
                <thead>
                  <tr><th>Subtes</th><th>Soal</th><th>Skor per soal</th><th>Maks</th><th>Ambang batas</th></tr>
                </thead>
                <tbody>
                  {SUBTESTS.map((s) => (
                    <tr key={s.code}>
                      <td><span className={`code c-${s.code}`}>{s.label}</span>{s.name}</td>
                      <td>{s.questions}</td>
                      <td>{s.scoring}</td>
                      <td>{s.max}</td>
                      <td><span className="pg">{s.passingGrade}</span></td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td>Total</td>
                    <td>{EXAM.totalQuestions}</td>
                    <td>{EXAM.durationMinutes} menit</td>
                    <td>{EXAM.maxScore}</td>
                    <td>Lolos ketiganya</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="src">
              Ambang batas mengacu KepmenPANRB Nomor 321 Tahun 2024 untuk formasi umum. Ketentuan 2026 mengikuti
              keputusan resmi.
            </p>
          </div>
          <div className="rule-list">
            {RULES.map((r) => (
              <div className="rule" key={r.title}>
                <Icon name={r.icon} />
                <div><h3>{r.title}</h3><p className="j">{r.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
