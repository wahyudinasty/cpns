import type {
  FaqItem, IconCard, NavLink, Plan, PlanFeature, SocialLink, Step, Subtest, SubtestCode, TimeSlot,
} from '../types';

export const SITE = {
  name: 'rekrutmencpns.id',
  home: 'https://rekrutmencpns.id',
  registerUrl: 'https://app.rekrutmencpns.id/register',
  loginUrl: 'https://app.rekrutmencpns.id/login',
  whatsapp: { display: '+62 896 5555 8055', href: 'https://wa.me/6289655558055' },
  email: 'admin@rekrutmencpns.id',
  officialUrl: 'https://sscasn.bkn.go.id',
  /** Estimasi pengumuman CPNS 2026 (00.00 WIB). */
  announcementDate: '2026-11-20T00:00:00+07:00',
  year: 2026,
} as const;

export const EXAM = {
  totalQuestions: 110,
  durationMinutes: 100,
  maxScore: 550,
} as const;

/** Aturan penilaian SKD — acuan KepmenPANRB No. 321 Tahun 2024 (formasi umum). */
export const SUBTESTS: readonly Subtest[] = [
  { code: 'twk', label: 'TWK', name: 'Wawasan Kebangsaan',    questions: 30, scoring: 'Benar 5, salah 0',       min: 0,  max: 150, passingGrade: 65,  step: 5 },
  { code: 'tiu', label: 'TIU', name: 'Intelegensia Umum',     questions: 35, scoring: 'Benar 5, salah 0',       min: 0,  max: 175, passingGrade: 80,  step: 5 },
  { code: 'tkp', label: 'TKP', name: 'Karakteristik Pribadi', questions: 45, scoring: '1 sampai 5 per pilihan', min: 45, max: 225, passingGrade: 166, step: 1 },
];

export const SUBTEST_COLOR: Record<SubtestCode, string> = {
  twk: 'var(--twk)',
  tiu: 'var(--tiu)',
  tkp: 'var(--tkp)',
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Jadwal',  href: `${SITE.home}/#jadwal` },
  { label: 'Paket',   href: `${SITE.home}/#paket` },
  { label: 'Try Out', href: `${SITE.home}/tryout`, active: true },
  { label: 'Materi',  href: `${SITE.home}/materi` },
  { label: 'Formasi', href: `${SITE.home}/formasi` },
  { label: 'CPNS 2026', href: `${SITE.home}/cpns`, badge: 'Baru' },
];

export const HERO_FACTS: readonly { icon: string; text: string }[] = [
  { icon: 'ui-checks', text: '110 soal' },
  { icon: 'stopwatch', text: '100 menit' },
  { icon: 'trophy',    text: 'Ranking nasional' },
  { icon: 'gift',      text: '1x gratis' },
];

export const RULES: readonly IconCard[] = [
  { icon: 'dash-circle',       title: 'Tidak ada nilai minus',       text: 'Jawaban salah atau kosong bernilai 0. Isi semua soal, jangan ada yang dilewatkan.' },
  { icon: 'diagram-3',         title: 'Wajib lolos ketiga subtes',   text: 'Skor total tinggi tidak cukup. Satu subtes di bawah ambang batas berarti tidak lolos SKD.' },
  { icon: 'sort-numeric-down', title: 'Peringkat berdasarkan total', text: 'Peserta yang lolos ambang batas diurutkan berdasarkan total skor untuk melaju ke tahap SKB.' },
];

export const TIME_PLAN: readonly TimeSlot[] = [
  { label: 'TKP', description: 'TKP, 45 soal, kerjakan duluan',     minutes: 25, color: 'var(--tkp)' },
  { label: 'TWK', description: 'TWK, 30 soal',                      minutes: 25, color: 'var(--twk)' },
  { label: 'TIU', description: 'TIU, 35 soal hitungan dan logika',  minutes: 40, color: 'var(--tiu)' },
  { label: 'Cek', description: 'Cek ulang soal ragu-ragu',          minutes: 10, color: 'var(--soft)' },
];

export const TIPS: readonly Omit<IconCard, 'icon'>[] = [
  { title: 'Jangan terpaku pada satu soal',     text: 'Kalau lebih dari satu menit belum ketemu jawabannya, tandai ragu-ragu dan lanjutkan. Kembali lagi di akhir.' },
  { title: 'Isi semua jawaban',                 text: 'Tidak ada nilai minus. Sebelum waktu habis, pastikan tidak ada soal yang kosong.' },
  { title: 'Di TKP, pilih respons paling ideal', text: 'Semua pilihan TKP bernilai 1 sampai 5. Pilih sikap yang paling proaktif dan berorientasi pada pelayanan.' },
  { title: 'Kejar subtes terlemah dulu',        text: 'Lihat skor per subtes di hasil try out. Lolos ketiga ambang batas lebih penting daripada menaikkan satu subtes yang sudah aman.' },
];

export const RESULTS: readonly IconCard[] = [
  { icon: 'lightning-charge',  title: 'Skor per subtes',      text: 'Nilai TWK, TIU, TKP, dan total langsung keluar begitu kamu klik selesai.' },
  { icon: 'check2-circle',     title: 'Status passing grade', text: 'Langsung terlihat subtes mana yang sudah lolos dan mana yang masih kurang.' },
  { icon: 'trophy',            title: 'Ranking nasional',     text: 'Bandingkan skormu dengan peserta lain dari seluruh Indonesia secara real-time.' },
  { icon: 'graph-up-arrow',    title: 'Grafik analisis',      text: 'Pantau perkembangan skor dan kelemahan per sub-materi dari try out ke try out.' },
  { icon: 'chat-square-text',  title: 'Pembahasan soal',      text: 'Kunci jawaban dan pembahasan lengkap tersedia di paket Premium.' },
  { icon: 'patch-check',       title: 'Sertifikat SKD',       text: 'Unduh sertifikat hasil try out sebagai catatan progres belajarmu.' },
];

export const PLANS: readonly Plan[] = [
  { id: 'free',    name: 'Free',    price: 'Rp 0',      note: 'Tanpa kartu kredit',
    cta: { label: 'Coba Gratis',   href: SITE.registerUrl, variant: 'white' } },
  { id: 'premium', name: 'Premium', price: 'Rp 100rb',  period: '/tahun', note: 'Kurang dari Rp 300/hari', badge: 'Paling hemat',
    cta: { label: 'Ambil Premium', href: SITE.registerUrl, variant: 'sky' } },
];

export const PLAN_FEATURES: readonly PlanFeature[] = [
  { feature: 'Try Out SKD 110 soal',        free: { kind: 'limited', text: '1x Try Out Dasar' }, premium: { kind: 'strong', text: 'Tak terbatas' } },
  { feature: 'Ranking nasional',            free: { kind: 'check' },                             premium: { kind: 'check' } },
  { feature: 'Sertifikat SKD',              free: { kind: 'check' },                             premium: { kind: 'check' } },
  { feature: 'Grafik statistik',            free: { kind: 'limited', text: 'Dasar' },            premium: { kind: 'strong', text: 'Lengkap' } },
  { feature: 'Pembahasan & kunci jawaban',  free: { kind: 'limited', text: 'Terbatas' },         premium: { kind: 'strong', text: 'Lengkap' } },
  { feature: 'Materi premium',              free: { kind: 'cross' },                             premium: { kind: 'check' } },
  { feature: 'Grup diskusi',                free: { kind: 'cross' },                             premium: { kind: 'check' } },
];

export const STEPS: readonly Step[] = [
  { no: '01', icon: 'person-plus', title: 'Daftar akun',        text: 'Registrasi gratis dengan email aktif untuk mendapatkan tiket try out pertamamu.' },
  { no: '02', icon: 'list-check',  title: 'Pilih try out',      text: 'Buka menu Try Out di dashboard dan pilih paket SKD yang tersedia.' },
  { no: '03', icon: 'stopwatch',   title: 'Kerjakan 100 menit', text: 'Siapkan koneksi stabil dan tempat tenang, lalu kerjakan 110 soal sampai selesai.' },
  { no: '04', icon: 'bar-chart',   title: 'Lihat hasil',        text: 'Cek skor, status passing grade, dan posisimu di ranking nasional.' },
];

export const FAQS: readonly FaqItem[] = [
  { question: 'Apakah try out ini benar-benar gratis?', answer: 'Ya. Cukup daftar akun untuk mendapatkan 1x Try Out SKD lengkap 110 soal tanpa biaya dan tanpa kartu kredit.' },
  { question: 'Apakah formatnya sama dengan SKD CPNS?', answer: 'Ya. Jumlah soal, durasi 100 menit, pembagian TWK, TIU, TKP, dan aturan penilaiannya mengikuti format SKD CPNS, dengan tampilan CAT yang mirip ujian sebenarnya.' },
  { question: 'Bagaimana penilaian TKP?',               answer: 'Setiap pilihan jawaban TKP punya bobot 1 sampai 5. Tidak ada jawaban yang bernilai 0, jadi skor TKP paling rendah 45 dan paling tinggi 225.' },
  { question: 'Apakah bisa dikerjakan lewat HP?',       answer: 'Bisa. Try out dapat dikerjakan lewat browser di HP, tablet, maupun laptop. Pastikan koneksi internet stabil selama 100 menit pengerjaan.' },
  { question: 'Apa yang terjadi kalau waktu habis?',    answer: 'Jawaban yang sudah kamu isi tersimpan dan langsung dinilai. Soal yang belum dijawab bernilai 0.' },
  { question: 'Apakah bisa melihat pembahasan soal?',   answer: 'Pembahasan lengkap dan kunci jawaban detail tersedia di paket Premium. Paket gratis menampilkan skor, status passing grade, grafik, dan ranking nasional.' },
];

export const SOCIALS: readonly SocialLink[] = [
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/rekrutmencpns.id/' },
  { label: 'Threads',   icon: 'threads',   href: 'https://www.threads.net/rekrutmencpns.id/' },
  { label: 'TikTok',    icon: 'tiktok',    href: 'https://www.tiktok.com/@rekrutmencpns' },
  { label: 'YouTube',   icon: 'youtube',   href: 'https://www.youtube.com/@rekrutmencpns/' },
  { label: 'Telegram',  icon: 'telegram',  href: 'https://t.me/rekrutmencpnsid' },
];

export const FOOTER_LINKS = {
  layanan: [
    { label: 'Try Out Gratis', href: `${SITE.home}/tryout` },
    { label: 'Materi SKD',     href: `${SITE.home}/materi` },
    { label: 'Info CPNS 2026', href: `${SITE.home}/cpns` },
    { label: 'Paket Premium',  href: `${SITE.home}/#paket` },
  ],
  dukungan: [
    { label: 'FAQ',               href: `${SITE.home}/#faq` },
    { label: 'Kebijakan Privasi', href: `${SITE.home}/privasi` },
    { label: 'Kontak Kami',       href: SITE.whatsapp.href, external: true },
  ],
} as const;
