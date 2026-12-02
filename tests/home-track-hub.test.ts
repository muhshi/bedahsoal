import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { PackageData } from '@/lib/catalog';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
  }),
}));

import { HomeTrackHub } from '@/components/catalog/HomeTrackHub';

describe('HomeTrackHub', () => {
  const mockPackages: PackageData[] = [
    {
      id: 'skd-2026-1',
      title: 'SKD CPNS 2026 Format Terbaru — Paket 1',
      slug: 'skd-cpns-2026-prediksi-1',
      description: 'Format baru KepmenPANRB 674/2026.',
      examType: 'SKD_CPNS',
      price: 29000,
      promoPrice: 0,
      isFree: true,
      tryouts: [{ id: 't-26-1', title: 'SKD 2026 P1', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'skd-2026-2',
      title: 'SKD CPNS 2026 Format Terbaru — Paket 2',
      slug: 'skd-cpns-2026-prediksi-2',
      description: 'Penalaran & Matriks.',
      examType: 'SKD_CPNS',
      price: 29000,
      promoPrice: 0,
      isFree: true,
      tryouts: [{ id: 't-26-2', title: 'SKD 2026 P2', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'skd-2026-3',
      title: 'SKD CPNS 2026 Format Terbaru — Paket 3',
      slug: 'skd-cpns-2026-hots-3',
      description: 'Intensif HOTS.',
      examType: 'SKD_CPNS',
      price: 39000,
      promoPrice: 0,
      isFree: true,
      tryouts: [{ id: 't-26-3', title: 'SKD 2026 P3', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'skd-classic-1',
      title: 'Simulasi SKD CPNS 110 Butir - Level Medium',
      slug: 'skd-cpns-medium-110',
      description: 'Arsip klasik.',
      examType: 'SKD_CPNS',
      price: 29000,
      promoPrice: 0,
      isFree: true,
      tryouts: [{ id: 't-classic', title: 'SKD Medium', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'lpdp-1',
      title: 'TBS Beasiswa LPDP',
      slug: 'tbs-beasiswa-lpdp',
      description: 'LPDP TBS.',
      examType: 'LPDP_TBS',
      price: 35000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't-lpdp', title: 'TBS 40', durationMinutes: 60, totalQuestions: 40 }],
    },
    {
      id: 'utbk-1',
      title: 'UTBK SNBT 2026',
      slug: 'utbk-snbt-2026-mastery',
      description: 'UTBK.',
      examType: 'UTBK_SNBT',
      price: 35000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't-utbk', title: 'UTBK 45', durationMinutes: 60, totalQuestions: 45 }],
    },
    {
      id: 'osn-1',
      title: 'OSN Matematika',
      slug: 'olimpiade-matematika-sains',
      description: 'Olimpiade.',
      examType: 'MATH_OLYMPIAD',
      price: 50000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't-osn', title: 'OSN 20', durationMinutes: 90, totalQuestions: 20 }],
    },
  ];

  it('renders the 4 track entry cards linking to /katalog?track=...', () => {
    const html = renderToStaticMarkup(
      React.createElement(HomeTrackHub, {
        packages: mockPackages,
        userPackageIds: [],
      })
    );

    expect(html).toContain('/katalog?track=SKD_CPNS');
    expect(html).toContain('/katalog?track=LPDP_TBS');
    expect(html).toContain('/katalog?track=UTBK_SNBT');
    expect(html).toContain('/katalog?track=MATH_OLYMPIAD');
  });

  it('shows only up to 3 featured packages on the homepage and omits classic clutter', () => {
    const html = renderToStaticMarkup(
      React.createElement(HomeTrackHub, {
        packages: mockPackages,
        userPackageIds: [],
      })
    );

    expect(html).toContain('SKD CPNS 2026 Format Terbaru — Paket 1');
    expect(html).toContain('SKD CPNS 2026 Format Terbaru — Paket 2');
    expect(html).toContain('SKD CPNS 2026 Format Terbaru — Paket 3');
    expect(html).not.toContain('Simulasi SKD CPNS 110 Butir - Level Medium');
    expect(html).toContain('Buka Katalog Lengkap');
    expect(html).toContain('href="/katalog"');
  });

  it('strictly adheres to Editorial Paper design tokens', () => {
    const html = renderToStaticMarkup(
      React.createElement(HomeTrackHub, {
        packages: mockPackages,
        userPackageIds: [],
      })
    );

    expect(html).not.toContain('dark:');
    expect(html).not.toMatch(/rounded-(xl|2xl|3xl)/);
  });
});
