import Link from "next/link";
import { Fragment, Suspense } from "react";
import { Check, ArrowRight } from "lucide-react";
import { StartExamButton } from "@/components/exam/StartExamButton";
import { UserNav } from "@/components/auth/UserNav";
import { HomeTrackHub } from "@/components/catalog/HomeTrackHub";
import { InteractiveDocketCard } from "@/components/home/InteractiveDocketCard";
import { FOCUS_CPNS_ONLY, FREE_BETA_MODE } from "@/lib/catalog-config";
import { fetchActiveCatalogData } from "@/lib/packages";

const TICKER_ITEMS = FOCUS_CPNS_ONLY
  ? [
      "SKD CPNS 2026 — 110 butir (KepmenPANRB 674)",
      "TWK 30 · TIU 35 · TKP 45",
      "Passing grade resmi BKN & tie-breaker",
      "Simulasi Resmi & Mode Latihan",
      "Timer server terauthorisasi",
      "Pembahasan analitis per langkah",
      "Zero answer leakage",
    ]
  : [
      "SKD CPNS 2026 — 110 butir (KepmenPANRB 674)",
      "LPDP TBS — 40 butir",
      "UTBK-SNBT — 45 butir",
      "OSN Matematika — 25 butir",
      "Timer server terauthorisasi",
      "Pembahasan analitis per langkah",
      "Zero answer leakage",
    ];

async function PackageList() {
  const { packages, userPackageIds } = await fetchActiveCatalogData();

  return <HomeTrackHub packages={packages} userPackageIds={userPackageIds} />;
}

function PackageListSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="h-20 bg-paper-2 border border-line" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="editorial-card p-6 h-72 space-y-4">
            <div className="h-4 bg-paper-3 w-1/4" />
            <div className="h-6 bg-paper-3 w-3/4" />
            <div className="h-16 bg-paper w-full" />
            <div className="h-8 bg-paper-3 w-1/3 mt-6" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      {/* 1. Refined Editorial Header */}
      <UserNav />

      {/* 2. Split Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-20 lg:pt-24 lg:pb-28 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Editorial Headline & Value Proposition */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 border border-line-strong bg-white px-3 py-1.5 text-xs font-medium text-ink-2">
                <span className="w-2 h-2 bg-red-stamp flex-none" aria-hidden="true" />
                <span>
                  {FOCUS_CPNS_ONLY
                    ? "Simulasi CBT · SKD CPNS 2026 (KepmenPANRB 674/2026)"
                    : "Simulasi CBT · SKD / LPDP / UTBK / OSN"}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-ink tracking-[-0.025em] leading-[1.05] max-w-xl">
                Ujian bukan soal tebak-tebakan.{" "}
                <em className="italic text-red-stamp font-normal">Bedah soalnya.</em>
              </h1>

              <p className="text-base sm:text-lg text-ink-2 leading-relaxed max-w-[54ch] font-sans">
                Simulasi ujian dengan timer server, penilaian resmi, dan pembahasan yang menunjukkan
                di mana logikamu patah — bukan sekadar angka di akhir layar.
              </p>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <StartExamButton
                  tryoutId="tryout-skd-2026-prediksi-1"
                  label="Mulai simulasi gratis"
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-6 border border-ink bg-ink text-paper font-sans text-sm font-semibold tracking-tight hover:bg-red-stamp hover:border-red-stamp shadow-paper transition-all cursor-pointer"
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                />
                <Link
                  href="/katalog"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 border border-line-strong bg-white text-ink font-sans text-sm font-semibold hover:border-ink hover:bg-paper-2 transition-colors"
                >
                  Lihat katalog paket
                </Link>
              </div>

              {/* Clean Specification Strip */}
              <div className="pt-6 border-t border-line flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs text-ink-2 font-sans">
                <span className="inline-flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-green-stamp shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-ink font-semibold tabular-nums">110 butir</strong> Format 2026
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-green-stamp shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-ink font-semibold">Timer server</strong> akurat
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-green-stamp shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-ink font-semibold">Pembahasan</strong> per langkah
                  </span>
                </span>
              </div>
            </div>

            {/* Right Column: Interactive Live Simulation Teaser Card */}
            <div className="lg:col-span-5">
              <InteractiveDocketCard />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Subtle Specifications Ticker Band */}
      <div
        className="border-b border-line bg-paper-2/80 overflow-hidden py-3 select-none"
        aria-label="Spesifikasi platform"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-2"
            >
              {TICKER_ITEMS.map((item) => (
                <Fragment key={item}>
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 bg-red-stamp/60 inline-block" aria-hidden="true" />
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 4. The 4 Integrity Pillars (Cara Kerja / Ledger Ujian Jujur) */}
      <section id="keunggulan" className="py-20 sm:py-24 border-b border-line bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-ink leading-[1.08]">
                Ujian yang jujur.
                <br />
                <span className="font-normal text-ink-3">Nilai yang bisa dibela.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-ink-2 max-w-md leading-relaxed font-sans">
              Empat hal yang kami anggap tidak bisa dikompromikan saat kamu sedang berlatih
              untuk menghadapi ujian penentu masa depan.
            </p>
          </div>

          {/* Editorial Ledger Grid */}
          <div className="border-t border-line-strong divide-y divide-line">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-start">
              <div className="md:col-span-2 font-mono text-2xl sm:text-3xl font-semibold text-red-stamp leading-none tabular-nums">
                01
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink">
                  Soal yang tidak bocor.
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed font-sans max-w-[60ch]">
                  Kunci jawaban dan bobot nilai tidak pernah dikirim ke browser selama ujian berjalan.
                  Yang kamu lihat hanya soal, pilihan, dan sisa waktu — integritas nilai terjaga murni.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-start">
              <div className="md:col-span-2 font-mono text-2xl sm:text-3xl font-semibold text-red-stamp leading-none tabular-nums">
                02
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink">
                  Waktu yang tidak bisa ditawar.
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed font-sans max-w-[60ch]">
                  Timer dikunci oleh server. Mengganti jam ponsel atau me-refresh halaman tidak
                  menambah satu detik pun. Disiplin waktu dilatih persis seperti di bilik ujian CAT resmi.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-start">
              <div className="md:col-span-2 font-mono text-2xl sm:text-3xl font-semibold text-red-stamp leading-none tabular-nums">
                03
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink">
                  Nilai yang bisa dipertanggungjawabkan.
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed font-sans max-w-[60ch]">
                  Skor TWK, TIU, dan TKP dihitung mengikuti passing grade KepmenPANRB dan tie-breaker resmi BKN.
                  Bukan rata-rata yang dibuat-buat, sehingga peta kesiapanmu terukur objektif.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-start">
              <div className="md:col-span-2 font-mono text-2xl sm:text-3xl font-semibold text-red-stamp leading-none tabular-nums">
                04
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-ink">
                  Pembahasan yang membedah.
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed font-sans max-w-[60ch]">
                  Setiap jawaban salah diurai: langkah mana yang patah, konsep mana yang perlu diulang,
                  dan bagaimana cara berpikir yang benar. Belajar dari kekeliruan, bukan sekadar melihat kunci.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Katalog Paket Tryout */}
      <section id="katalog" className="py-20 sm:py-24 border-b border-line scroll-mt-16">
        <div id="paket-ujian" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-[-0.02em]">
                Pilihan Paket &amp; Latihan Terarah
              </h2>
              <p className="text-sm sm:text-base text-ink-2 mt-2 max-w-xl font-sans">
                {FOCUS_CPNS_ONLY
                  ? "Seluruh paket SKD CPNS telah diperbarui ke Format 2026 (KepmenPANRB 674/2026) lengkap dengan Penalaran Induktif, Kecukupan Data, dan Figural visual."
                  : "Pilih jalur ujian target Anda: SKD CPNS, Beasiswa LPDP, UTBK-SNBT, atau Olimpiade Sains."}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-line-strong text-xs font-medium text-green-stamp self-start md:self-auto">
              <span className="w-2 h-2 bg-green-stamp" aria-hidden="true" />
              <span>
                {FREE_BETA_MODE
                  ? "Akses Terbuka Selama Beta · Gratis"
                  : "Masa Akses Selamanya per Paket"}
              </span>
            </div>
          </div>

          <Suspense fallback={<PackageListSkeleton />}>
            <PackageList />
          </Suspense>
        </div>
      </section>

      {/* 6. Editorial CTA Band */}
      <section className="bg-ink text-paper py-20 sm:py-24 border-b border-ink">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-paper">
            Siap Menguji Kemampuanmu Hari Ini?
          </h2>
          <p className="text-paper-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed font-sans">
            Coba simulasi penuh SKD CPNS 2026 (110 butir TWK, TIU, TKP) sekarang juga langsung di browser.
            Rasakan navigasi instan dan timer server real-time tanpa biaya.
          </p>
          <div className="pt-2">
            <StartExamButton
              tryoutId="tryout-skd-2026-prediksi-1"
              label="Buka CBT Player Sekarang"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-8 border border-paper bg-paper text-ink font-sans text-sm font-bold hover:bg-red-stamp hover:border-red-stamp hover:text-paper transition-colors cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* 7. Editorial Paper Footer */}
      <footer className="mt-auto bg-paper-2 text-ink-2 py-12 border-t border-line text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-line-strong">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-8 h-8 bg-ink text-paper flex items-center justify-center font-serif font-bold text-sm border border-ink">
                [B]
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight text-ink leading-none">
                  Bedah<em className="text-red-stamp not-italic font-normal">Soal</em>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3 mt-0.5">
                  Ruang Bedah Ujian
                </span>
              </div>
            </Link>

            <div className="flex flex-wrap items-center gap-6 font-sans text-xs font-medium">
              <Link href="/katalog" className="text-ink-2 hover:text-ink transition-colors">
                Katalog Paket
              </Link>
              <a href="#keunggulan" className="text-ink-2 hover:text-ink transition-colors">
                Prinsip Ujian
              </a>
              <Link href="/dashboard" className="text-ink-2 hover:text-ink transition-colors">
                Rapor &amp; Riwayat
              </Link>
              <StartExamButton
                tryoutId="tryout-tiu-60"
                label="Drill TIU 60 →"
                className="text-red-stamp font-semibold hover:underline"
              />
            </div>
          </div>

          <div className="pt-1 font-sans text-xs text-ink-3 leading-relaxed space-y-2 max-w-4xl">
            <p>
              <strong className="text-ink font-semibold">Penafian Independen:</strong> Platform ini merupakan
              sarana simulasi belajar mandiri independen dan tidak terafiliasi secara resmi dengan Badan Kepegawaian Negara
              (BKN) maupun Kementerian Pendayagunaan Aparatur Negara dan Reformasi Birokrasi (PANRB). Nilai tryout adalah
              hasil simulasi dan tidak menjamin kelulusan pada seleksi resmi pemerintah.
            </p>
            <p className="font-mono text-[11px]">
              &copy; 2026 BedahSoal Platform · Ruang Bedah Ujian CBT. Seluruh hak cipta dilindungi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
