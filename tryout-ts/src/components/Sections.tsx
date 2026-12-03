import { FAQS, PLAN_FEATURES, PLANS, RESULTS, SITE, STEPS } from '../data/content';
import type { PlanCell } from '../types';
import { Button, Icon, SectionHead } from './ui';

/* ===== HASIL ===== */
export function ResultsSection() {
  return (
    <section id="hasil" className="result-sec">
      <div className="wrap">
        <SectionHead center pill={{ icon: 'bar-chart-line', label: 'Hasil Try Out', white: true }}
          title="Yang kamu dapat" accent="setelah ujian" />
        <div className="result-grid">
          {RESULTS.map((r) => (
            <div className="r-card" key={r.title}>
              <Icon name={r.icon} />
              <h3>{r.title}</h3>
              <p className="j">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== PAKET ===== */
function Cell({ cell }: { cell: PlanCell }) {
  switch (cell.kind) {
    case 'check':   return <Icon name="check-circle-fill" className="yes" />;
    case 'cross':   return <Icon name="x-circle" className="no" />;
    case 'limited': return <span className="lim">{cell.text}</span>;
    case 'strong':  return <b>{cell.text}</b>;
  }
}

export function PlansSection() {
  return (
    <section id="paket">
      <div className="wrap">
        <SectionHead center pill={{ icon: 'gem', label: 'Pilih Try Out' }}
          title="Mulai gratis," accent="upgrade kapan saja" />
        <div className="cmp">
          <div className="cmp-head">
            <div className="info">
              <h3>Bandingkan paket</h3>
              <p>Sistem CAT dan penilaian sama di kedua paket.</p>
            </div>
            {PLANS.map((p) => (
              <div className={`ph${p.id === 'premium' ? ' pro' : ''}`} key={p.id}>
                {p.badge && <span className="best">{p.badge}</span>}
                <span className="name">{p.name}</span>
                <div className="amt">{p.price}{p.period && <small>{p.period}</small>}</div>
                <span className="note">{p.note}</span>
              </div>
            ))}
          </div>
          {PLAN_FEATURES.map((f) => (
            <div className="cmp-row" key={f.feature}>
              <div>{f.feature}</div>
              <div><Cell cell={f.free} /></div>
              <div><Cell cell={f.premium} /></div>
            </div>
          ))}
          <div className="cmp-btn">
            <div />
            {PLANS.map((p) => (
              <div key={p.id}>
                <Button href={p.cta.href} variant={p.cta.variant} full>{p.cta.label}</Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== ALUR ===== */
export function StepsSection() {
  return (
    <section id="alur" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead center pill={{ icon: 'signpost-split', label: 'Cara Ikut' }}
          title={`${STEPS.length} langkah`} accent="ikut try out" />
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.no}>
              <span className="no-s">{s.no}</span>
              <Icon name={s.icon} />
              <h3>{s.title}</h3>
              <p className="j">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== FAQ ===== */
export function FaqSection() {
  return (
    <section id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead center pill={{ icon: 'question-circle', label: 'FAQ' }} title="Seputar" accent="Try Out SKD" />
        <div className="faq">
          {FAQS.map((f, i) => (
            <details key={f.question} open={i === 0}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== CTA ===== */
export function CtaSection() {
  return (
    <div className="wrap">
      <div className="cta">
        <div>
          <h2>Siap mengukur kemampuanmu?</h2>
          <p>Ambil try out gratis sekarang dan lihat seberapa siap kamu menghadapi SKD CPNS {SITE.year}.</p>
        </div>
        <div className="acts">
          <Button href={SITE.registerUrl}>Mulai Try Out Gratis <Icon name="arrow-right" /></Button>
          <small>Sudah punya akun? <a href={SITE.loginUrl}>Masuk di sini</a></small>
        </div>
      </div>
    </div>
  );
}
