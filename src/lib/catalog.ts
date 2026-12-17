import { isTrackVisible } from './catalog-config';

export interface PackageData {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  examType: string;
  price: number;
  promoPrice: number | null;
  isFree: boolean;
  isOwned?: boolean;
  tryouts: Array<{
    id: string;
    title: string;
    durationMinutes: number;
    totalQuestions: number;
  }>;
}

export interface CategoryTabMeta {
  key: string;
  code: string;
  label: string;
  name: string;
  shortName: string;
  trackIndex: string;
  description: string;
  accentColor: string;
}

export type PackageEdition = '2026' | 'DRILL' | 'CLASSIC' | 'STANDARD';
export type EditionFilter = 'ALL' | '2026' | 'DRILL' | 'CLASSIC';

export const CATEGORY_TABS: CategoryTabMeta[] = [
  {
    key: 'ALL',
    code: '00',
    label: '00: SEMUA PAKET',
    name: 'Semua Paket Ujian',
    shortName: 'Semua',
    trackIndex: '00 / ALL',
    description: 'Seluruh paket simulasi CBT dengan timer server dan penilaian resmi.',
    accentColor: '#191713',
  },
  {
    key: 'SKD_CPNS',
    code: '01',
    label: '01: SKD CPNS',
    name: 'SKD CPNS & Kedinasan',
    shortName: 'SKD CPNS',
    trackIndex: '01 / SKD',
    description:
      'Simulasi resmi format BKN (TWK, TIU, TKP) dengan kalkulasi Passing Grade KepmenPANRB dan perankingan serentak.',
    accentColor: '#23415c',
  },
  {
    key: 'LPDP_TBS',
    code: '02',
    label: '02: TBS LPDP',
    name: 'Beasiswa LPDP (Tes Bakat Skolastik)',
    shortName: 'TBS LPDP',
    trackIndex: '02 / LPDP',
    description:
      'Standar seleksi substansi beasiswa: Penalaran Verbal Kritis, Pemecahan Masalah (Problem Solving), dan Kuantitatif Lanjutan.',
    accentColor: '#2f5a44',
  },
  {
    key: 'UTBK_SNBT',
    code: '03',
    label: '03: UTBK-SNBT',
    name: 'UTBK-SNBT 2026/2027 (TPS & Literasi)',
    shortName: 'UTBK-SNBT',
    trackIndex: '03 / UTBK',
    description:
      'Mastery Tes Potensi Skolastik (TPS), Literasi Bahasa Indonesia/Inggris, dan Penalaran Matematika persiapan masuk PTN.',
    accentColor: '#b67a18',
  },
  {
    key: 'MATH_OLYMPIAD',
    code: '04',
    label: '04: OLIMPIADE',
    name: 'Olimpiade Sains & Matematika (OSN)',
    shortName: 'OLIMPIADE',
    trackIndex: '04 / OSN',
    description:
      'Problem solving tingkat tinggi (Aljabar, Geometri, Teori Bilangan, Kombinatorika) dengan KaTeX Math & Negative Marking (+4/-1).',
    accentColor: '#c4402a',
  },
];

export const CATEGORIES: Record<string, CategoryTabMeta> = CATEGORY_TABS.reduce(
  (acc, tab) => {
    if (tab.key !== 'ALL') {
      acc[tab.key] = tab;
    }
    return acc;
  },
  {} as Record<string, CategoryTabMeta>
);

export function getVisibleCategoryTabs(): CategoryTabMeta[] {
  return CATEGORY_TABS.filter((tab) => tab.key === 'ALL' || isTrackVisible(tab.key));
}

export function getCategoryMeta(key: string): CategoryTabMeta {
  return (
    CATEGORIES[key] || {
      key,
      code: '99',
      label: `99: ${key}`,
      name: key.replace(/_/g, ' '),
      shortName: key.replace(/_/g, ' '),
      trackIndex: `99 / ${key.slice(0, 4)}`,
      description: 'Paket latihan dan simulasi ujian.',
      accentColor: '#191713',
    }
  );
}

export function resolvePackageEdition(pkg: PackageData): PackageEdition {
  const totalQuestions = pkg.tryouts.reduce((sum, t) => sum + t.totalQuestions, 0);
  if (pkg.examType === 'SKD_CPNS') {
    if (pkg.slug.startsWith('skd-cpns-2026-')) {
      return '2026';
    }
    if (totalQuestions > 0 && totalQuestions < 110) {
      return 'DRILL';
    }
    return 'CLASSIC';
  }

  if (pkg.slug.includes('2026') || pkg.title.includes('2026')) {
    return '2026';
  }

  return 'STANDARD';
}

export function getEditionBadgeMeta(edition: PackageEdition): {
  label: string;
  toneClass: string;
} {
  switch (edition) {
    case '2026':
      return {
        label: 'FORMAT 2026',
        toneClass: 'border-[#c4402a] bg-[#c4402a]/10 text-[#9c2f1e]',
      };
    case 'DRILL':
      return {
        label: 'DRILL SUBTES',
        toneClass: 'border-[#23415c] bg-[#23415c]/10 text-[#23415c]',
      };
    case 'CLASSIC':
      return {
        label: 'FORMAT 2026 · LEVEL',
        toneClass: 'border-line-strong bg-paper-2 text-ink-2',
      };
    case 'STANDARD':
    default:
      return {
        label: 'STANDAR RESMI',
        toneClass: 'border-[#2f5a44]/40 bg-[#2f5a44]/10 text-[#2f5a44]',
      };
  }
}

export function filterPackagesBySearch(packages: PackageData[], query: string): PackageData[] {
  const q = query.trim().toLowerCase();
  if (!q) return packages;
  return packages.filter((pkg) => {
    const titleMatch = pkg.title.toLowerCase().includes(q);
    const descMatch = (pkg.description || '').toLowerCase().includes(q);
    const examTypeMatch = pkg.examType.toLowerCase().includes(q);
    const slugMatch = pkg.slug.toLowerCase().includes(q);
    const tryoutMatch = pkg.tryouts?.some((t) => t.title.toLowerCase().includes(q));
    return titleMatch || descMatch || examTypeMatch || slugMatch || tryoutMatch;
  });
}

export function filterPackagesByCategory(packages: PackageData[], activeTab: string): PackageData[] {
  if (activeTab === 'ALL') {
    return packages;
  }
  return packages.filter((pkg) => (pkg.examType || 'SKD_CPNS') === activeTab);
}

export function filterPackagesByEdition(
  packages: PackageData[],
  edition: EditionFilter
): PackageData[] {
  if (edition === 'ALL') return packages;
  return packages.filter((pkg) => resolvePackageEdition(pkg) === edition);
}

export function groupPackagesByCategory(packages: PackageData[]): Record<string, PackageData[]> {
  return packages.reduce<Record<string, PackageData[]>>((acc, pkg) => {
    const type = pkg.examType || 'SKD_CPNS';
    if (!acc[type]) acc[type] = [];
    acc[type].push(pkg);
    return acc;
  }, {});
}

export function pickFeaturedHomePackages(packages: PackageData[], limit = 3): PackageData[] {
  const skd2026 = packages.filter(
    (p) => p.examType === 'SKD_CPNS' && resolvePackageEdition(p) === '2026'
  );
  if (skd2026.length >= limit) {
    return skd2026.slice(0, limit);
  }

  const seen = new Set(skd2026.map((p) => p.id));
  const rest2026 = packages.filter((p) => !seen.has(p.id) && resolvePackageEdition(p) === '2026');
  const combined = [...skd2026, ...rest2026];
  if (combined.length >= limit) {
    return combined.slice(0, limit);
  }

  const combinedIds = new Set(combined.map((p) => p.id));
  const fallback = packages.filter((p) => !combinedIds.has(p.id));
  return [...combined, ...fallback].slice(0, limit);
}

export interface TrackSummary {
  meta: CategoryTabMeta;
  packageCount: number;
  totalQuestions: number;
  hasFree: boolean;
}

export function summarizeCatalogTracks(packages: PackageData[]): TrackSummary[] {
  const grouped = groupPackagesByCategory(packages);
  return getVisibleCategoryTabs()
    .filter((tab) => tab.key !== 'ALL')
    .map((meta) => {
      const items = grouped[meta.key] || [];
      const totalQuestions = items.reduce(
        (sum, pkg) => sum + pkg.tryouts.reduce((tSum, t) => tSum + t.totalQuestions, 0),
        0
      );
      const hasFree = items.some((pkg) => pkg.isFree || (pkg.promoPrice ?? pkg.price) <= 0);
      return {
        meta,
        packageCount: items.length,
        totalQuestions,
        hasFree,
      };
    });
}
