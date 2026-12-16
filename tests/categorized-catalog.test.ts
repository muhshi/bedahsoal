import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
  }),
}));

import {
  PackageData,
  CategorizedCatalog,
  CATEGORY_TABS,
  CATEGORIES,
  getCategoryMeta,
  filterPackagesByCategory,
  groupPackagesByCategory,
  filterPackagesBySearch,
} from '@/components/catalog/CategorizedCatalog';
import {
  getVisibleCategoryTabs,
  resolvePackageEdition,
  filterPackagesByEdition,
  pickFeaturedHomePackages,
  summarizeCatalogTracks,
} from '@/lib/catalog';

describe('Categorized Catalog Grouping & Tab Logic', () => {
  const mockPackages: PackageData[] = [
    {
      id: 'pkg-skd-1',
      title: 'Simulasi TIU 60',
      slug: 'simulasi-tiu-60',
      description: 'Deskripsi TIU',
      examType: 'SKD_CPNS',
      price: 0,
      promoPrice: null,
      isFree: true,
      tryouts: [{ id: 't1', title: 'TIU 60', durationMinutes: 60, totalQuestions: 60 }],
    },
    {
      id: 'pkg-skd-2',
      title: 'Mastery SKD 110',
      slug: 'mastery-skd-110',
      description: 'Deskripsi SKD',
      examType: 'SKD_CPNS',
      price: 29000,
      promoPrice: 19000,
      isFree: false,
      tryouts: [{ id: 't2', title: 'SKD 110', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'pkg-lpdp-1',
      title: 'TBS LPDP Paket 1',
      slug: 'tbs-lpdp-p1',
      description: 'Deskripsi LPDP',
      examType: 'LPDP_TBS',
      price: 35000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't3', title: 'TBS 40', durationMinutes: 60, totalQuestions: 40 }],
    },
    {
      id: 'pkg-utbk-1',
      title: 'UTBK SNBT 2026',
      slug: 'utbk-snbt-2026',
      description: 'Deskripsi UTBK',
      examType: 'UTBK_SNBT',
      price: 35000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't4', title: 'UTBK 45', durationMinutes: 60, totalQuestions: 45 }],
    },
    {
      id: 'pkg-math-1',
      title: 'OSN Matematika',
      slug: 'osn-math-p1',
      description: 'Deskripsi OSN',
      examType: 'MATH_OLYMPIAD',
      price: 50000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't5', title: 'OSN 20', durationMinutes: 90, totalQuestions: 20 }],
    },
  ];

  it('defines the canonical Empat Meja Ujian category tabs', () => {
    const tabLabels = CATEGORY_TABS.map((t) => t.label);
    expect(tabLabels).toContain('00: SEMUA PAKET');
    expect(tabLabels).toContain('01: SKD CPNS');
    expect(tabLabels).toContain('02: TBS LPDP');
    expect(tabLabels).toContain('03: UTBK-SNBT');
    expect(tabLabels).toContain('04: OLIMPIADE');
    expect(CATEGORY_TABS).toHaveLength(5);
  });

  it('returns appropriate category metadata from getCategoryMeta', () => {
    const skd = getCategoryMeta('SKD_CPNS');
    expect(skd.code).toBe('01');
    expect(skd.trackIndex).toBe('01 / SKD');
    expect(skd.accentColor).toBe('#23415c');

    const lpdp = getCategoryMeta('LPDP_TBS');
    expect(lpdp.code).toBe('02');
    expect(lpdp.trackIndex).toBe('02 / LPDP');

    const unknown = getCategoryMeta('CUSTOM_TRACK');
    expect(unknown.code).toBe('99');
  });

  it('correctly partitions packages by examType using groupPackagesByCategory', () => {
    const grouped = groupPackagesByCategory(mockPackages);

    expect(Object.keys(grouped)).toHaveLength(4);
    expect(grouped['SKD_CPNS']).toHaveLength(2);
    expect(grouped['LPDP_TBS']).toHaveLength(1);
    expect(grouped['UTBK_SNBT']).toHaveLength(1);
    expect(grouped['MATH_OLYMPIAD']).toHaveLength(1);
  });

  it('filters packages accurately based on selected category tab', () => {
    expect(filterPackagesByCategory(mockPackages, 'ALL')).toHaveLength(5);
    expect(filterPackagesByCategory(mockPackages, 'SKD_CPNS')).toHaveLength(2);
    expect(filterPackagesByCategory(mockPackages, 'LPDP_TBS')).toHaveLength(1);
    expect(filterPackagesByCategory(mockPackages, 'UTBK_SNBT')).toHaveLength(1);
    expect(filterPackagesByCategory(mockPackages, 'MATH_OLYMPIAD')).toHaveLength(1);
  });

  it('calculates total questions per category properly', () => {
    const skdQuestions = mockPackages
      .filter((p) => p.examType === 'SKD_CPNS')
      .flatMap((p) => p.tryouts)
      .reduce((sum, t) => sum + t.totalQuestions, 0);

    expect(skdQuestions).toBe(170);
  });

  it('correctly identifies free, owned, and discounted package status', () => {
    const userOwnedIds = new Set(['pkg-skd-2']);

    const checkIsOwned = (pkg: PackageData) => {
      if (pkg.isFree) return true;
      const effectivePrice = pkg.promoPrice ?? pkg.price;
      if (effectivePrice <= 0) return true;
      return userOwnedIds.has(pkg.id) || !!pkg.isOwned;
    };

    expect(checkIsOwned(mockPackages[0])).toBe(true); // isFree = true
    expect(checkIsOwned(mockPackages[1])).toBe(true); // in userOwnedIds
    expect(checkIsOwned(mockPackages[2])).toBe(false); // paid and not owned
    expect(checkIsOwned(mockPackages[3])).toBe(false); // paid and not owned
  });

  it('renders section header, CPNS-only visible tabs, and free beta actions without prices', () => {
    const visibleTabs = getVisibleCategoryTabs().map((t) => t.key);
    expect(visibleTabs).toEqual(['ALL', 'SKD_CPNS']);

    const html = renderToStaticMarkup(
      React.createElement(CategorizedCatalog, {
        packages: mockPackages,
        userPackageIds: ['pkg-skd-2'],
      })
    );

    // Section Header and CPNS-focused Mono Subhead
    expect(html).toContain('Katalog Paket');
    expect(html).toContain('SKD CPNS 2026 &amp; LATIHAN TERARAH');

    // Only CPNS-visible Category Tabs are rendered
    expect(html).toContain('00: SEMUA PAKET');
    expect(html).toContain('01: SKD CPNS');
    expect(html).not.toContain('02: TBS LPDP');
    expect(html).not.toContain('03: UTBK-SNBT');
    expect(html).not.toContain('04: OLIMPIADE');

    // Index card styling tokens
    expect(html).toContain('bg-[#fbf8f0]');
    expect(html).toContain('border-[#191713]');
    expect(html).toContain('shadow-paper');

    // Free Beta badge & direct action, no price labels or checkout triggers
    expect(html).toContain('GRATIS BETA');
    expect(html).toContain('Mulai Ujian');
    expect(html).not.toContain('Biaya Akses');
    expect(html).not.toContain('Rp ');
    expect(html).not.toContain('Beli Paket');
    expect(html).not.toContain('Hanya Gratis');
  });

  it('unlocks paid packages as GRATIS BETA and hides promo/price labels in free beta mode', () => {
    const html = renderToStaticMarkup(
      React.createElement(CategorizedCatalog, {
        packages: [mockPackages[1]], // pkg-skd-2 with price 29000, promoPrice 19000, unowned
        userPackageIds: [],
      })
    );

    expect(html).toContain('GRATIS BETA');
    expect(html).toContain('Mulai Ujian');
    expect(html).not.toContain('PROMO');
    expect(html).not.toContain('Rp 19.000');
    expect(html).not.toContain('Rp 29.000');
    expect(html).not.toContain('Biaya Akses');
    expect(html).not.toContain('Beli Paket');
  });

  it('renders empty state when no packages exist in catalog', () => {
    const html = renderToStaticMarkup(
      React.createElement(CategorizedCatalog, {
        packages: [],
        userPackageIds: [],
      })
    );

    expect(html).toContain('LEMBAR SOAL BELUM TERSEDIA');
    expect(html).toContain('Belum ada paket pada meja ujian ini');
  });

  it('renders search input and dynamic counter (Menampilkan X dari Y paket)', () => {
    const html = renderToStaticMarkup(
      React.createElement(CategorizedCatalog, {
        packages: mockPackages,
        userPackageIds: [],
      })
    );

    expect(html).toContain('Cari paket SKD CPNS');
    expect(html).toContain('Menampilkan');
    expect(html).toContain('dari');
    expect(html).toContain('paket');
  });

  it('supports edition badges, sub-filters, and compact ledger table mode without Biaya column', () => {
    const html = renderToStaticMarkup(
      React.createElement(CategorizedCatalog, {
        packages: mockPackages,
        userPackageIds: [],
        initialView: 'ledger',
      })
    );

    expect(html).toContain('Format 2026');
    expect(html).toContain('Indeks Ringkas');
    expect(html).toContain('<table');
    expect(html).not.toContain('>Biaya<');
    expect(html).not.toContain('Hanya Gratis');
    expect(html).not.toContain('Rp ');
  });
});

describe('filterPackagesBySearch', () => {
  const samplePackages: PackageData[] = [
    {
      id: 'p1',
      title: 'Tryout Akbar SKD CPNS 2026',
      slug: 'skd-cpns',
      description: 'Simulasi TWK, TIU, TKP',
      examType: 'SKD_CPNS',
      price: 0,
      promoPrice: null,
      isFree: true,
      tryouts: [{ id: 't1', title: 'SKD Sesi 1', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'p2',
      title: 'Mastery TBS LPDP',
      slug: 'tbs-lpdp',
      description: 'Penalaran Verbal dan Kuantitatif',
      examType: 'LPDP_TBS',
      price: 50000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't2', title: 'TBS Sesi 1', durationMinutes: 90, totalQuestions: 60 }],
    },
  ];

  it('filters packages matching title or description', () => {
    const result = filterPackagesBySearch(samplePackages, 'LPDP');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('p2');
  });

  it('is case-insensitive', () => {
    const result = filterPackagesBySearch(samplePackages, 'skd');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('p1');
  });

  it('returns all when query is empty', () => {
    const result = filterPackagesBySearch(samplePackages, '');
    expect(result).toHaveLength(2);
  });

  it('matches examType or slug or tryout title', () => {
    const resultBySlug = filterPackagesBySearch(samplePackages, 'tbs-lpdp');
    expect(resultBySlug).toHaveLength(1);

    const resultByTryout = filterPackagesBySearch(samplePackages, 'TBS Sesi');
    expect(resultByTryout).toHaveLength(1);
  });

  it('returns empty array when search query matches nothing', () => {
    const result = filterPackagesBySearch(samplePackages, 'nonexistentxyz');
    expect(result).toHaveLength(0);
  });

  it('handles leading and trailing whitespace properly', () => {
    const result = filterPackagesBySearch(samplePackages, '  lpdp   ');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('p2');
  });

  it('safely handles packages with null description', () => {
    const pkgWithNullDesc: PackageData = {
      ...samplePackages[0],
      description: null,
    };
    const result = filterPackagesBySearch([pkgWithNullDesc], 'skd');
    expect(result).toHaveLength(1);
  });
});

describe('Catalog Edition & Hub Helpers', () => {
  const sample: PackageData[] = [
    {
      id: 'new-1',
      title: 'SKD CPNS 2026 Format Terbaru — Paket 1',
      slug: 'skd-cpns-2026-prediksi-1',
      description: 'Format KepmenPANRB 674/2026',
      examType: 'SKD_CPNS',
      price: 29000,
      promoPrice: 0,
      isFree: true,
      tryouts: [{ id: 't-new-1', title: 'SKD 2026 P1', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'drill-1',
      title: 'Simulasi Mandiri TIU 60 Soal',
      slug: 'simulasi-tiu-60-mastery',
      description: 'Drill TIU',
      examType: 'SKD_CPNS',
      price: 0,
      promoPrice: null,
      isFree: true,
      tryouts: [{ id: 't-drill-1', title: 'TIU 60', durationMinutes: 60, totalQuestions: 60 }],
    },
    {
      id: 'classic-1',
      title: 'Simulasi SKD CPNS 110 Butir - Level Medium',
      slug: 'skd-cpns-medium-110',
      description: 'Klasik',
      examType: 'SKD_CPNS',
      price: 29000,
      promoPrice: 0,
      isFree: true,
      tryouts: [{ id: 't-classic-1', title: 'SKD Medium', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'utbk-1',
      title: 'UTBK-SNBT 2026/2027 Mastery',
      slug: 'utbk-snbt-2026-mastery',
      description: 'TPS & Literasi',
      examType: 'UTBK_SNBT',
      price: 35000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't-utbk-1', title: 'UTBK 45', durationMinutes: 60, totalQuestions: 45 }],
    },
  ];

  it('classifies packages into 2026, DRILL, and CLASSIC editions', () => {
    expect(resolvePackageEdition(sample[0])).toBe('2026');
    expect(resolvePackageEdition(sample[1])).toBe('DRILL');
    expect(resolvePackageEdition(sample[2])).toBe('CLASSIC');
    expect(resolvePackageEdition(sample[3])).toBe('2026');
  });

  it('filters packages by edition cleanly', () => {
    expect(filterPackagesByEdition(sample, 'ALL')).toHaveLength(4);
    expect(filterPackagesByEdition(sample, '2026').map((p) => p.id)).toEqual(['new-1', 'utbk-1']);
    expect(filterPackagesByEdition(sample, 'DRILL').map((p) => p.id)).toEqual(['drill-1']);
    expect(filterPackagesByEdition(sample, 'CLASSIC').map((p) => p.id)).toEqual(['classic-1']);
  });

  it('picks up to 3 featured packages prioritizing SKD 2026 newest editions', () => {
    const featured = pickFeaturedHomePackages(sample);
    expect(featured.length).toBeLessThanOrEqual(3);
    expect(featured[0].id).toBe('new-1');
  });

  it('summarizes track package counts and question totals', () => {
    const summary = summarizeCatalogTracks(sample);
    const skd = summary.find((s) => s.meta.key === 'SKD_CPNS');
    expect(skd?.packageCount).toBe(3);
    expect(skd?.totalQuestions).toBe(280);
    expect(skd?.hasFree).toBe(true);
  });
});
