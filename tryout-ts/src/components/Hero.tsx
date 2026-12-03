import { EXAM, HERO_FACTS, SITE, SUBTEST_COLOR, SUBTESTS } from '../data/content';
import { useLoopingCountdown, usePrefersReducedMotion } from '../hooks';
import { daysUntil, formatHms } from '../lib/time';
import { Button, Icon } from './ui';

function Announcement() {
  const days = daysUntil(SITE.announcementDate);
  return (
    <span className="ann">
      {days > 0 ? (
        <><span>{days} hari</span> lagi menuju estimasi pengumuman CPNS {SITE.year}</>
      ) : (
        <><span>Info</span> Seleksi CPNS {SITE.year} sudah dimulai, latihan sekarang</>
      )}
    </span>
  );
}

/** Kartu peserta dengan timer hiasan. */
function ParticipantCard() {
  const reduced = usePrefersReducedMotion();
  const secondsLeft = useLoopingCountdown(EXAM.durationMinutes * 60, reduced);

  const facts = [
    ['Jumlah soal', `${EXAM.totalQuestions} butir`],
    ['Durasi', `${EXAM.durationMinutes} menit`],
    ['Nilai maksimal', String(EXAM.maxScore)],
    ['Hasil', 'Langsung keluar'],
  ] as const;

  return (
    <div className="ticket" aria-label="Contoh kartu peserta try out">
      <div className="tk-top">
        <div><small>Kartu Peserta</small><b>Try Out SKD CPNS</b></div>
        <span className="tag">Sistem CAT</span>
      </div>
      <div className="tk-body">
        <div className="tk-grid">
          {facts.map(([label, value]) => (
            <div key={label}><small>{label}</small><b>{value}</b></div>
          ))}
        </div>
      </div>
      <div className="tk-cut" />
      <div className="tk-body">
        <div className="tk-subs">
          {SUBTESTS.map((s) => (
            <div className="tk-sub" key={s.code}>
              <span className={`code c-${s.code}`}>{s.label}</span>
              <div className="bar">
                <i style={{
                  width: `${((s.questions / EXAM.totalQuestions) * 100).toFixed(1)}%`,
                  background: SUBTEST_COLOR[s.code],
                }} />
              </div>
              <span>{s.questions} soal</span>
            </div>
          ))}
        </div>
      </div>
      <div className="tk-foot">
        <span>Panjang bar = porsi soal dari {EXAM.totalQuestions}</span>
        <span>Timer <b>{formatHms(secondsLeft)}</b></span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="crumb">
            <a href={SITE.home}>Home</a><Icon name="chevron-right" />Try Out SKD
          </div>
          <Announcement />
          <h1>Try Out <span>SKD CPNS {SITE.year}</span></h1>
          <p className="lead j">
            Ukur kesiapanmu dengan simulasi SKD yang mengikuti format seleksi CPNS: {EXAM.totalQuestions} soal TWK,
            TIU, dan TKP dalam {EXAM.durationMinutes} menit, penilaian sesuai passing grade, dan peringkat nasional
            begitu ujian selesai.
          </p>
          <div className="hero-btns">
            <Button href={SITE.registerUrl}>Mulai Try Out Gratis <Icon name="arrow-right" /></Button>
            <Button href="#cek-pg" variant="white"><Icon name="calculator" /> Cek Passing Grade</Button>
          </div>
          <div className="facts">
            {HERO_FACTS.map((f) => (
              <span key={f.text}><Icon name={f.icon} /> {f.text}</span>
            ))}
          </div>
        </div>
        <ParticipantCard />
      </div>
      <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 44 C 240 80, 480 10, 720 36 S 1200 72, 1440 26 L 1440 80 L 0 80 Z" fill="#F4FAFF" />
      </svg>
    </section>
  );
}
