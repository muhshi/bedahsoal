import { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { UserNav } from '@/components/auth/UserNav';
import { CategorizedCatalog } from '@/components/catalog/CategorizedCatalog';
import { getActiveExamTracks } from '@/lib/catalog-config';
import { fetchActiveCatalogData } from '@/lib/packages';
import type { EditionFilter } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Katalog Paket Ujian - BedahSoal',
  description:
    'Jelajahi seluruh paket tryout SKD CPNS 2026 format KepmenPANRB 674/2026, simulasi penuh 110 butir, dan drill subtes TWK, TIU, TKP.',
};

interface KatalogPageProps {
  searchParams: Promise<{
    track?: string;
    edition?: string;
    q?: string;
    view?: string;
    free?: string;
  }>;
}

const VALID_TRACKS = new Set(['ALL', ...getActiveExamTracks()]);
const VALID_EDITIONS = new Set<EditionFilter>(['ALL', '2026', 'DRILL', 'CLASSIC']);

async function KatalogContent({ searchParams }: KatalogPageProps) {
  const [params, catalogData] = await Promise.all([searchParams, fetchActiveCatalogData()]);

  const initialTrack =
    params.track && VALID_TRACKS.has(params.track) ? params.track : 'SKD_CPNS';
  const initialEdition =
    params.edition && VALID_EDITIONS.has(params.edition as EditionFilter)
      ? (params.edition as EditionFilter)
      : 'ALL';
  const initialQuery = typeof params.q === 'string' ? params.q : '';
  const initialView = params.view === 'ledger' ? 'ledger' : 'cards';
  const initialFreeOnly = params.free === '1';

  return (
    <CategorizedCatalog
      packages={catalogData.packages}
      userPackageIds={catalogData.userPackageIds}
      initialTrack={initialTrack}
      initialEdition={initialEdition}
      initialQuery={initialQuery}
      initialView={initialView}
      initialFreeOnly={initialFreeOnly}
      syncUrl
    />
  );
}

function KatalogSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="h-24 border-b border-[#191713] bg-[#eae3d2]/60" />
      <div className="h-11 border border-[#191713] bg-[#fbf8f0]" />
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-10 w-32 bg-[#ded4bf] border border-[#b9ac91]" />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="border border-[#191713] bg-[#fbf8f0] p-6 h-72 space-y-4 shadow-paper"
          >
            <div className="h-4 bg-[#ded4bf] w-1/3" />
            <div className="h-6 bg-[#ded4bf] w-3/4" />
            <div className="h-16 bg-[#f3efe3] w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function KatalogPage({ searchParams }: KatalogPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3efe3] text-[#191713] selection:bg-[#c4402a] selection:text-[#f3efe3]">
      <UserNav activeTab="catalog" />

      <div className="border-b border-[#d2c8b2] bg-[#eae3d2]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7a7365] flex items-center gap-2">
            <Link href="/" className="hover:text-[#191713]">
              Beranda
            </Link>
            <span>/</span>
            <span className="text-[#191713] font-bold">Katalog Paket Ujian</span>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#2f5a44] font-semibold">
            Filter Edisi 2026 &amp; Indeks Ringkas Tersedia
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Suspense fallback={<KatalogSkeleton />}>
          <KatalogContent searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
