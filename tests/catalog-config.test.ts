import { describe, it, expect } from 'vitest';
import {
  FOCUS_CPNS_ONLY,
  FREE_BETA_MODE,
  getActiveExamTracks,
  isTrackVisible,
} from '@/lib/catalog-config';
import { getVisibleCategoryTabs, summarizeCatalogTracks, type PackageData } from '@/lib/catalog';

describe('Catalog Focus & Free Beta Config', () => {
  it('enables CPNS-only focus and free beta mode', () => {
    expect(FOCUS_CPNS_ONLY).toBe(true);
    expect(FREE_BETA_MODE).toBe(true);
    expect(getActiveExamTracks()).toEqual(['SKD_CPNS']);
    expect(isTrackVisible('SKD_CPNS')).toBe(true);
    expect(isTrackVisible('LPDP_TBS')).toBe(false);
    expect(isTrackVisible('UTBK_SNBT')).toBe(false);
    expect(isTrackVisible('MATH_OLYMPIAD')).toBe(false);
  });

  it('filters visible category tabs and track summaries to active tracks', () => {
    const visibleTabs = getVisibleCategoryTabs();
    expect(visibleTabs.map((t) => t.key)).toEqual(['ALL', 'SKD_CPNS']);

    const samplePackages: PackageData[] = [
      {
        id: '1',
        title: 'SKD 1',
        slug: 'skd-cpns-2026-prediksi-1',
        description: 'Desc',
        examType: 'SKD_CPNS',
        price: 29000,
        promoPrice: 0,
        isFree: true,
        tryouts: [{ id: 't1', title: 'T1', durationMinutes: 100, totalQuestions: 110 }],
      },
      {
        id: '2',
        title: 'LPDP 1',
        slug: 'tbs-beasiswa-lpdp',
        description: 'Desc',
        examType: 'LPDP_TBS',
        price: 29000,
        promoPrice: null,
        isFree: false,
        tryouts: [{ id: 't2', title: 'T2', durationMinutes: 60, totalQuestions: 40 }],
      },
    ];

    const summaries = summarizeCatalogTracks(samplePackages);
    expect(summaries).toHaveLength(1);
    expect(summaries[0].meta.key).toBe('SKD_CPNS');
  });
});
