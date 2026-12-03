# Try Out SKD CPNS 2026 — TypeScript

Clone halaman https://rekrutmencpns.id/tryout dalam **React + TypeScript + Vite**.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + build produksi ke dist/
npm run preview    # menjalankan hasil build
npm test           # unit test logika (Vitest)
npm run typecheck  # cek tipe saja
```

## Struktur

```
src/
├── main.tsx                     # entry: font Poppins, Bootstrap Icons, CSS global
├── App.tsx                      # menyusun semua section
├── types.ts                     # semua tipe/interface (Subtest, Plan, FaqItem, ...)
├── data/content.ts              # SEMUA konten halaman (teks, harga, link, passing grade)
├── lib/
│   ├── passingGrade.ts          # logika kalkulator passing grade (pure function)
│   ├── time.ts                  # daysUntil(), formatHms()
│   └── logic.test.ts            # unit test
├── hooks/index.ts               # useScrolled, useLoopingCountdown, usePrefersReducedMotion
├── components/
│   ├── ui.tsx                   # Icon, Button, SectionHead, Logo
│   ├── Navbar.tsx               # navbar sticky + menu burger mobile
│   ├── Hero.tsx                 # hero + kartu peserta + timer
│   ├── RulesSection.tsx         # tabel aturan & penilaian
│   ├── PassingGradeCalculator.tsx
│   ├── StrategySection.tsx      # pembagian waktu 100 menit + tips
│   ├── Sections.tsx             # Hasil, Paket, Alur, FAQ, CTA
│   └── Footer.tsx
└── styles/global.css            # CSS asli situs
```

## Mengubah konten

Hampir semua perubahan cukup di `src/data/content.ts`:

- **Passing grade / skor maks** → `SUBTESTS`
- **Harga paket & fitur** → `PLANS`, `PLAN_FEATURES`
- **Link daftar/login, WA, email** → `SITE`
- **Tanggal hitung mundur pengumuman** → `SITE.announcementDate`
- **FAQ, langkah, tips** → `FAQS`, `STEPS`, `TIPS`

Semua data bertipe ketat, jadi kesalahan (misal kode subtes salah ketik) langsung ketahuan saat `npm run typecheck`.
