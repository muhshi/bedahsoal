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
      id: 'skd-drill-1',
      title: 'Simulasi Mandiri TIU 60 Soal',
      slug: 'simulasi-tiu-60-mastery',
      description: 'Drill TIU.',
      examType: 'SKD_CPNS',
      price: 0,
      promoPrice: null,
      isFree: true,
      tryouts: [{ id: 't-drill', title: 'TIU 60', durationMinutes: 60, totalQuestions: 60 }],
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

  it('renders the 3 focused SKD CPNS edition cards and hides non-CPNS tracks', () => {
    const html = renderToStaticMarkup(
      React.createElement(HomeTrackHub, {
        packages: mockPackages,
        userPackageIds: [],
      })
    );

    expect(html).toContain('/katalog?track=SKD_CPNS&amp;edition=2026');
    expect(html).toContain('/katalog?track=SKD_CPNS&amp;edition=CLASSIC');
    expect(html).toContain('/katalog?track=SKD_CPNS&amp;edition=DRILL');
    expect(html).toContain('01 / EDISI 2026');
    expect(html).toContain('02 / SIMULASI PENUH');
    expect(html).toContain('03 / DRILL SUBTES');
    expect(html).toContain('Format 2026 KepmenPANRB');
    expect(html).toContain('Arsip Simulasi 110 Butir');
    expect(html).toContain('Latihan Intensif Subtes');
    expect(html).toContain('3 Paket');
    expect(html).toContain('330 Butir');

    expect(html).not.toContain('/katalog?track=LPDP_TBS');
    expect(html).not.toContain('/katalog?track=UTBK_SNBT');
    expect(html).not.toContain('/katalog?track=MATH_OLYMPIAD');
  });

  it('hides price labels and renders GRATIS BETA with Mulai Ujian in free beta mode', () => {
    const paidCpnsPackage: PackageData = {
      id: 'skd-paid-1',
      title: 'SKD CPNS 2026 Format Terbaru — Paket 4',
      slug: 'skd-cpns-2026-kemenpan-4',
      description: 'Paket berbayar saat normal, gratis saat beta.',
      examType: 'SKD_CPNS',
      price: 39000,
      promoPrice: 29000,
      isFree: false,
      tryouts: [{ id: 't-26-4', title: 'SKD 2026 P4', durationMinutes: 100, totalQuestions: 110 }],
    };

    const html = renderToStaticMarkup(
      React.createElement(HomeTrackHub, {
        packages: [paidCpnsPackage],
        userPackageIds: [],
      })
    );

    expect(html).toContain('GRATIS BETA');
    expect(html).toContain('Mulai Ujian');
    expect(html).not.toContain('Biaya Akses');
    expect(html).not.toContain('Rp ');
    expect(html).not.toContain('Beli Paket');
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
