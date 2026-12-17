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
      <div className="h-24 border-b border-line-strong bg-paper-2/60" />
      <div className="h-11 border border-line-strong bg-white" />
      <div className="flex gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-10 w-32 bg-paper-3 border border-line" />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="editorial-card p-6 h-72 space-y-4"
          >
            <div className="h-4 bg-paper-3 w-1/3" />
            <div className="h-6 bg-paper-3 w-3/4" />
            <div className="h-16 bg-paper w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function KatalogPage({ searchParams }: KatalogPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <UserNav activeTab="catalog" />

      <div className="border-b border-line bg-paper-2/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3 flex items-center gap-2">
            <Link href="/" className="hover:text-ink transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <span className="text-ink font-semibold">Katalog Paket Ujian</span>
          </div>
          <div className="font-sans text-xs text-green-stamp font-medium">
            Semua paket SKD CPNS telah diperbarui ke Format 2026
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
