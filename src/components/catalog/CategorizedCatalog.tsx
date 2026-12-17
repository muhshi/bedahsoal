'use client';

import React, { useEffect, useState } from 'react';
import {
  Clock,
  FileText,
  Lock,
  BookOpen,
  Search,
  X,
  LayoutGrid,
  List,
} from 'lucide-react';
import { StartExamButton } from '@/components/exam/StartExamButton';
import { CheckoutModal } from '@/components/payment/CheckoutModal';
import { StampBadge } from '@/components/ui/StampBadge';
import {
  FOCUS_CPNS_ONLY,
  FREE_BETA_MODE,
  isTrackVisible,
} from '@/lib/catalog-config';
import {
  PackageData,
  CategoryTabMeta,
  CATEGORY_TABS,
  CATEGORIES,
  getVisibleCategoryTabs,
  getCategoryMeta,
  EditionFilter,
  resolvePackageEdition,
  getEditionBadgeMeta,
  filterPackagesBySearch,
  filterPackagesByCategory,
  filterPackagesByEdition,
  groupPackagesByCategory,
} from '@/lib/catalog';

export {
  CATEGORY_TABS,
  CATEGORIES,
  getCategoryMeta,
  filterPackagesBySearch,
  filterPackagesByCategory,
  groupPackagesByCategory,
};
export type { PackageData, CategoryTabMeta, EditionFilter };

export interface CategorizedCatalogProps {
  packages: PackageData[];
  userPackageIds?: string[];
  initialTrack?: string;
  initialEdition?: EditionFilter;
  initialQuery?: string;
  initialView?: 'cards' | 'ledger';
  initialFreeOnly?: boolean;
  syncUrl?: boolean;
}

const EDITION_FILTERS: Array<{ key: EditionFilter; label: string }> = [
  { key: 'ALL', label: 'Semua Edisi' },
  { key: '2026', label: 'Format 2026' },
  { key: 'DRILL', label: 'Drill Subtes' },
  { key: 'CLASSIC', label: 'Arsip Klasik' },
];

export function CategorizedCatalog({
  packages,
  userPackageIds = [],
  initialTrack = 'ALL',
  initialEdition = 'ALL',
  initialQuery = '',
  initialView = 'cards',
  initialFreeOnly = false,
  syncUrl = false,
}: CategorizedCatalogProps) {
  const safeInitialTrack =
    initialTrack === 'ALL' || isTrackVisible(initialTrack) ? initialTrack : 'SKD_CPNS';
  const [activeTab, setActiveTab] = useState<string>(safeInitialTrack || 'ALL');
  const [editionFilter, setEditionFilter] = useState<EditionFilter>(initialEdition || 'ALL');
  const [freeOnly, setFreeOnly] = useState<boolean>(FREE_BETA_MODE ? false : initialFreeOnly);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery || '');
  const [viewMode, setViewMode] = useState<'cards' | 'ledger'>(initialView);
  const [examMode, setExamMode] = useState<'SIMULASI' | 'LATIHAN'>('SIMULASI');
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [ownedPackageIds, setOwnedPackageIds] = useState<Set<string>>(() => {
    const initial = new Set<string>(userPackageIds);
    packages.forEach((pkg) => {
      if (pkg.isOwned) initial.add(pkg.id);
    });
    return initial;
  });

  useEffect(() => {
    if (!syncUrl || typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (activeTab && activeTab !== 'ALL') params.set('track', activeTab);
    if (editionFilter !== 'ALL') params.set('edition', editionFilter);
    if (!FREE_BETA_MODE && freeOnly) params.set('free', '1');
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (viewMode !== 'cards') params.set('view', viewMode);
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [syncUrl, activeTab, editionFilter, freeOnly, searchQuery, viewMode]);

  const checkIsOwned = (pkg: PackageData) => {
    if (FREE_BETA_MODE) return true;
    if (pkg.isFree) return true;
    const effectivePrice = pkg.promoPrice ?? pkg.price;
    if (effectivePrice <= 0) return true;
    return ownedPackageIds.has(pkg.id) || !!pkg.isOwned;
  };

  const checkIsFreePackage = (pkg: PackageData) =>
    pkg.isFree || (pkg.promoPrice ?? pkg.price) <= 0;

  const visibleTabs = getVisibleCategoryTabs();
  const visiblePackages = packages.filter((pkg) =>
    isTrackVisible(pkg.examType || 'SKD_CPNS')
  );

  // Apply search + edition + free filters before tab grouping
  const searchedPackages = filterPackagesBySearch(visiblePackages, searchQuery);
  const editionPackages = filterPackagesByEdition(searchedPackages, editionFilter);
  const refinedPackages =
    !FREE_BETA_MODE && freeOnly
      ? editionPackages.filter(checkIsFreePackage)
      : editionPackages;

  const groupedPackages = groupPackagesByCategory(refinedPackages);
  const activeTabPackages = filterPackagesByCategory(refinedPackages, activeTab);

  const categoryKeys = visibleTabs.filter((tab) => tab.key !== 'ALL').map((tab) => tab.key);
  const displayedCategoryKeys =
    activeTab === 'ALL'
      ? categoryKeys.filter((k) => (groupedPackages[k]?.length || 0) > 0)
      : categoryKeys.includes(activeTab)
      ? [activeTab]
      : [];

  const totalDisplayed = activeTabPackages.length;
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    editionFilter !== 'ALL' ||
    (!FREE_BETA_MODE && freeOnly) ||
    activeTab !== 'ALL';

  const resetAllFilters = () => {
    setSearchQuery('');
    setEditionFilter('ALL');
    setFreeOnly(false);
    setActiveTab('ALL');
  };

  const renderActionControl = (pkg: PackageData, compact = false) => {
    const isOwned = checkIsOwned(pkg);
    if (isOwned) {
      return (
        <StartExamButton
          tryoutId={pkg.tryouts[0]?.id || 'tryout-tiu-60'}
          mode={examMode}
          label={examMode === 'LATIHAN' ? 'Mulai Latihan' : 'Mulai Ujian'}
          className={
            compact
              ? 'inline-flex items-center justify-center gap-1 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider bg-ink text-paper hover:bg-blue-ink border border-ink transition cursor-pointer whitespace-nowrap'
              : 'inline-flex items-center justify-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-ink text-paper hover:bg-red-stamp active:translate-y-0.5 border border-ink shadow-paper transition cursor-pointer'
          }
        />
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          setSelectedPackage(pkg);
          setIsCheckoutOpen(true);
        }}
        className={
          compact
            ? 'inline-flex items-center justify-center gap-1 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider bg-[#c4402a] text-white hover:bg-[#9c2f1e] border border-[#191713] transition cursor-pointer whitespace-nowrap'
            : 'inline-flex items-center justify-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#c4402a] text-white hover:bg-[#9c2f1e] active:translate-y-0.5 border border-[#191713] shadow-paper transition cursor-pointer'
        }
      >
        <Lock className="w-3.5 h-3.5 text-white/80" />
        <span>Beli Paket</span>
      </button>
    );
  };

  return (
    <div className="space-y-8" id="katalog">
      {/* Section Header */}
      <div className="space-y-3 pb-6 border-b border-[#191713]">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#7a7365]">
          <span className="inline-block w-2.5 h-2.5 bg-[#c4402a]" />
          <span>
            {FOCUS_CPNS_ONLY
              ? 'SKD CPNS 2026 & LATIHAN TERARAH'
              : 'EMPAT MEJA UJIAN & LATIHAN TERARAH'}
          </span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#191713]">
              Katalog Paket <span className="italic font-normal text-[#c4402a]">Ujian</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#4b463d] max-w-xl mt-1.5 leading-relaxed">
              {FOCUS_CPNS_ONLY
                ? 'Pilih paket simulasi SKD CPNS 2026 (TWK, TIU, TKP) dan drill subtes dengan timer server, passing grade resmi KepmenPANRB, serta pembahasan analitis.'
                : 'Pilih meja ujian target Anda: SKD CPNS, Beasiswa LPDP, UTBK-SNBT, atau Olimpiade Sains dengan timer server, passing grade resmi, dan pembahasan analitis.'}
            </p>
          </div>
          <div className="font-mono text-xs text-[#7a7365] uppercase tracking-wider shrink-0">
            Menampilkan <span className="font-bold text-[#191713]">{totalDisplayed}</span> dari{' '}
            <span className="font-bold text-[#191713]">{visiblePackages.length}</span> paket
          </div>
        </div>
      </div>

      {/* Live Instant Search Bar */}
      <div className="relative">
        <div className="flex items-center border border-[#191713] bg-[#fbf8f0] shadow-paper focus-within:ring-2 focus-within:ring-[#191713]/20 transition-all">
          <div className="pl-3.5 pr-2 text-[#7a7365] flex items-center justify-center">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              FOCUS_CPNS_ONLY
                ? 'Cari paket SKD CPNS, edisi 2026, atau drill subtes (cth: TIU, TWK, TKP)...'
                : 'Cari paket, topik, atau jenis ujian (cth: SKD, LPDP, Olimpiade)...'
            }
            aria-label="Cari paket ujian"
            className="w-full bg-transparent font-sans text-xs sm:text-sm text-[#191713] placeholder-[#7a7365] py-2.5 pr-3 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="mr-3 px-2 py-1 font-mono text-xs text-[#7a7365] hover:text-[#c4402a] hover:bg-[#eae3d2] border border-[#d2c8b2] cursor-pointer flex items-center gap-1 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[10px] uppercase font-bold tracking-wider">
                Hapus
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Category Index Tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
        role="tablist"
        aria-label="Filter Meja Ujian"
      >
        {visibleTabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const count =
            tab.key === 'ALL'
              ? refinedPackages.length
              : (groupedPackages[tab.key] || []).length;

          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`group flex items-center gap-2 px-3.5 py-2.5 border font-mono text-xs font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-[#191713] text-[#fbf8f0] border-[#191713] shadow-paper'
                  : 'bg-[#fbf8f0] text-[#4b463d] border-[#b9ac91] hover:border-[#191713] hover:text-[#191713] hover:bg-[#eae3d2]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 text-[10px] font-mono border ${
                  isActive
                    ? 'border-[#fbf8f0]/30 text-[#fbf8f0] bg-white/10'
                    : 'border-[#b9ac91] text-[#7a7365] bg-[#eae3d2]/60'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Exam Mode Selector (Simulasi Resmi vs Mode Latihan) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-line-strong bg-white px-4 py-3">
        <div className="space-y-0.5">
          <p className="font-sans text-xs font-semibold text-ink">
            Mode Pengerjaan:{' '}
            <span className="text-red-stamp">
              {examMode === 'SIMULASI' ? 'Simulasi Resmi BKN' : 'Mode Latihan Interaktif'}
            </span>
          </p>
          <p className="font-sans text-xs text-ink-2">
            {examMode === 'SIMULASI'
              ? 'Timer ketat, kunci terkunci selama ujian, percobaan ke-1 masuk Peringkat Nasional.'
              : 'Bisa cek kunci & pembahasan langsung tiap soal setelah menjawab (tidak masuk peringkat).'}
          </p>
        </div>
        <div
          className="inline-flex shrink-0 border border-line-strong bg-paper p-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
          role="group"
          aria-label="Pilih mode pengerjaan ujian"
        >
          <button
            type="button"
            aria-pressed={examMode === 'SIMULASI'}
            onClick={() => setExamMode('SIMULASI')}
            className={`cursor-pointer px-3 py-1.5 transition ${
              examMode === 'SIMULASI'
                ? 'bg-ink text-paper'
                : 'text-ink-2 hover:text-ink'
            }`}
          >
            Simulasi
          </button>
          <button
            type="button"
            aria-pressed={examMode === 'LATIHAN'}
            onClick={() => setExamMode('LATIHAN')}
            className={`cursor-pointer px-3 py-1.5 transition ${
              examMode === 'LATIHAN'
                ? 'bg-green-stamp text-paper'
                : 'text-ink-2 hover:text-ink'
            }`}
          >
            Latihan
          </button>
        </div>
      </div>

      {/* Sub-filters (Edition & Free) + View Switcher (Kartu / Indeks Ringkas) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-y border-[#d2c8b2] py-3">
        <div className="flex flex-wrap items-center gap-2" aria-label="Filter edisi dan biaya">
          {EDITION_FILTERS.map((ef) => {
            const isSelected = editionFilter === ef.key;
            return (
              <button
                key={ef.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setEditionFilter(ef.key)}
                className={`px-2.5 py-1.5 border font-mono text-[10.5px] font-semibold uppercase tracking-wider transition cursor-pointer ${
                  isSelected
                    ? 'border-[#191713] bg-[#eae3d2] text-[#191713] shadow-[2px_2px_0px_#b9ac91]'
                    : 'border-[#d2c8b2] bg-[#fbf8f0] text-[#4b463d] hover:border-[#191713] hover:text-[#191713]'
                }`}
              >
                {ef.label}
              </button>
            );
          })}

          {!FREE_BETA_MODE && (
            <button
              type="button"
              aria-pressed={freeOnly}
              onClick={() => setFreeOnly((prev) => !prev)}
              className={`px-2.5 py-1.5 border font-mono text-[10.5px] font-semibold uppercase tracking-wider transition cursor-pointer ${
                freeOnly
                  ? 'border-[#2f5a44] bg-[#2f5a44] text-[#fbf8f0]'
                  : 'border-[#d2c8b2] bg-[#fbf8f0] text-[#2f5a44] hover:border-[#2f5a44]'
              }`}
            >
              Hanya Gratis
            </button>
          )}
        </div>

        {/* View Toggle */}
        <div className="inline-flex items-center border border-[#191713] bg-[#fbf8f0] self-start lg:self-auto">
          <button
            type="button"
            aria-pressed={viewMode === 'cards'}
            onClick={() => setViewMode('cards')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider cursor-pointer transition ${
              viewMode === 'cards'
                ? 'bg-[#191713] text-[#fbf8f0]'
                : 'text-[#4b463d] hover:text-[#191713]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Kartu</span>
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'ledger'}
            onClick={() => setViewMode('ledger')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border-l border-[#191713] font-mono text-[10.5px] font-bold uppercase tracking-wider cursor-pointer transition ${
              viewMode === 'ledger'
                ? 'bg-[#191713] text-[#fbf8f0]'
                : 'text-[#4b463d] hover:text-[#191713]'
            }`}
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Indeks Ringkas</span>
          </button>
        </div>
      </div>

      {/* Empty Search / Filter State */}
      {hasActiveFilters && totalDisplayed === 0 && (
        <div className="p-12 text-center border-2 border-dashed border-[#b9ac91] bg-[#fbf8f0] space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-[#c4402a]">
            PENCARIAN TIDAK DITEMUKAN
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#191713]">
            {searchQuery
              ? `Tidak ada paket untuk “${searchQuery}”`
              : 'Tidak ada paket yang sesuai kombinasi filter ini'}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#4b463d] max-w-md mx-auto">
            Coba atur ulang filter edisi, kata kunci, atau periksa meja ujian lainnya.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#191713] text-[#fbf8f0] hover:bg-[#c4402a] border border-[#191713] shadow-paper cursor-pointer transition"
              >
                Hapus Pencarian
              </button>
            )}
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#eae3d2] text-[#191713] hover:bg-[#d2c8b2] border border-[#b9ac91] cursor-pointer transition"
            >
              Reset Semua Filter
            </button>
          </div>
        </div>
      )}

      {/* Category Empty State (when no filters active) */}
      {!hasActiveFilters && totalDisplayed === 0 && (
        <div className="p-12 text-center border-2 border-dashed border-[#b9ac91] bg-[#fbf8f0] space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-[#7a7365]">
            LEMBAR SOAL BELUM TERSEDIA
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#191713]">
            Belum ada paket pada meja ujian ini
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#4b463d] max-w-md mx-auto">
            Paket untuk kategori ini sedang disiapkan oleh tim kurasi. Silakan periksa meja ujian lainnya.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('ALL')}
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#191713] text-[#fbf8f0] hover:bg-[#23415c] border border-[#191713] shadow-paper cursor-pointer transition"
          >
            Kembali ke Semua Paket
          </button>
        </div>
      )}

      {/* Categorized Package Sections */}
      <div className="space-y-12">
        {displayedCategoryKeys.map((catKey) => {
          const meta = getCategoryMeta(catKey);
          const catPackages = groupedPackages[catKey] || [];
          if (catPackages.length === 0) return null;

          return (
            <div key={catKey} className="space-y-5">
              {/* Category Strip Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#d2c8b2] pb-3">
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 text-white"
                    style={{ backgroundColor: meta.accentColor }}
                  >
                    {meta.trackIndex}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#191713]">
                    {meta.name}
                  </h3>
                </div>
                <p className="font-mono text-[11px] text-[#7a7365] uppercase tracking-wider">
                  {catPackages.length} Paket Ujian Tersedia
                </p>
              </div>

              {viewMode === 'ledger' ? (
                /* Compact Editorial Ledger Table */
                <div className="overflow-x-auto border border-[#191713] bg-[#fbf8f0] shadow-paper">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#191713] bg-[#eae3d2] font-mono text-[10px] font-bold uppercase tracking-wider text-[#4b463d]">
                        <th className="py-3 px-4 w-14">No</th>
                        <th className="py-3 px-4">Paket &amp; Edisi</th>
                        <th className="py-3 px-4 whitespace-nowrap">Komposisi</th>
                        {!FREE_BETA_MODE && (
                          <th className="py-3 px-4 whitespace-nowrap">Biaya</th>
                        )}
                        <th className="py-3 px-4 text-right whitespace-nowrap">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#d2c8b2]">
                      {catPackages.map((pkg, idx) => {
                        const isOwned = checkIsOwned(pkg);
                        const effectivePrice = pkg.promoPrice ?? pkg.price;
                        const hasDiscount =
                          pkg.promoPrice !== null && pkg.promoPrice < pkg.price;
                        const totalQuestions = pkg.tryouts.reduce(
                          (sum, t) => sum + t.totalQuestions,
                          0
                        );
                        const totalDuration = pkg.tryouts.reduce(
                          (sum, t) => sum + t.durationMinutes,
                          0
                        );
                        const edition = resolvePackageEdition(pkg);
                        const editionBadge = getEditionBadgeMeta(edition);

                        return (
                          <tr
                            key={pkg.id}
                            className="hover:bg-[#f3efe3] transition-colors align-middle"
                          >
                            <td className="py-3.5 px-4 font-mono text-xs font-bold text-[#7a7365]">
                              {String(idx + 1).padStart(2, '0')}
                            </td>
                            <td className="py-3.5 px-4 min-w-[260px]">
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                <span
                                  className={`px-1.5 py-0.5 border font-mono text-[9px] font-bold uppercase tracking-wider ${editionBadge.toneClass}`}
                                >
                                  {editionBadge.label}
                                </span>
                                {FREE_BETA_MODE ? (
                                  <span className="px-1.5 py-0.5 border border-[#2f5a44] font-mono text-[9px] font-bold uppercase text-[#2f5a44]">
                                    GRATIS BETA
                                  </span>
                                ) : pkg.isFree ? (
                                  <span className="px-1.5 py-0.5 border border-[#2f5a44] font-mono text-[9px] font-bold uppercase text-[#2f5a44]">
                                    GRATIS
                                  </span>
                                ) : isOwned ? (
                                  <span className="px-1.5 py-0.5 border border-[#2f5a44] font-mono text-[9px] font-bold uppercase text-[#2f5a44]">
                                    DIMILIKI
                                  </span>
                                ) : hasDiscount ? (
                                  <span className="px-1.5 py-0.5 border border-[#c4402a] font-mono text-[9px] font-bold uppercase text-[#c4402a]">
                                    PROMO
                                  </span>
                                ) : null}
                              </div>
                              <div className="font-serif text-base font-bold text-[#191713] leading-snug">
                                {pkg.title}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-[#4b463d] whitespace-nowrap">
                              <span className="font-bold text-[#191713]">
                                {totalQuestions} Soal
                              </span>{' '}
                              · {totalDuration}m
                            </td>
                            {!FREE_BETA_MODE && (
                              <td className="py-3.5 px-4 whitespace-nowrap">
                                {pkg.isFree ? (
                                  <span className="font-serif text-base font-bold text-[#2f5a44]">
                                    Gratis
                                  </span>
                                ) : (
                                  <div className="flex items-baseline gap-1.5">
                                    <span className="font-serif text-base font-bold text-[#191713]">
                                      Rp {effectivePrice.toLocaleString('id-ID')}
                                    </span>
                                    {hasDiscount && (
                                      <span className="font-mono text-[10px] text-[#7a7365] line-through">
                                        Rp {pkg.price.toLocaleString('id-ID')}
                                      </span>
                                    )}
                                  </div>
                                )}
                              </td>
                            )}
                            <td className="py-3.5 px-4 text-right">
                              {renderActionControl(pkg, true)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                /* Grid of 'Lembar Soal' Index Cards */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {catPackages.map((pkg, idx) => {
                    const isOwned = checkIsOwned(pkg);
                    const effectivePrice = pkg.promoPrice ?? pkg.price;
                    const hasDiscount = pkg.promoPrice !== null && pkg.promoPrice < pkg.price;

                    const totalQuestions = pkg.tryouts.reduce((sum, t) => sum + t.totalQuestions, 0);
                    const totalDuration = pkg.tryouts.reduce((sum, t) => sum + t.durationMinutes, 0);
                    const cardIndexNumber = String(idx + 1).padStart(2, '0');
                    const edition = resolvePackageEdition(pkg);
                    const editionBadge = getEditionBadgeMeta(edition);

                    return (
                      <article
                        key={pkg.id}
                        className="relative flex flex-col justify-between editorial-card editorial-card-hover p-5 sm:p-6 group"
                      >
                        <div className="space-y-4">
                          {/* Top Metadata Row: Index, Category Tag, Edition & Stamp Badge */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-[10.5px] font-semibold tracking-wider text-ink-3 tabular-nums">
                                {cardIndexNumber} / {meta.shortName}
                              </span>
                              <span
                                className={`font-mono text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 border ${editionBadge.toneClass}`}
                              >
                                {editionBadge.label}
                              </span>
                            </div>

                            {/* Stamp Badge */}
                            <div className="shrink-0">
                              {FREE_BETA_MODE ? (
                                <StampBadge label="GRATIS BETA" variant="green" rotate={-2} />
                              ) : pkg.isFree ? (
                                <StampBadge label="GRATIS" variant="green" rotate={-2} />
                              ) : isOwned ? (
                                <StampBadge label="DIMILIKI" variant="green" rotate={-2} />
                              ) : hasDiscount ? (
                                <StampBadge label="PROMO" variant="red" rotate={-2} />
                              ) : (
                                <StampBadge label="RESMI" variant="neutral" rotate={-2} />
                              )}
                            </div>
                          </div>

                          {/* Title */}
                          <h4 className="font-serif text-xl font-bold text-ink leading-snug group-hover:text-red-stamp transition-colors">
                            {pkg.title}
                          </h4>

                          {/* Description */}
                          <p className="font-sans text-xs sm:text-[13px] text-ink-2 line-clamp-3 leading-relaxed">
                            {pkg.description ||
                              'Paket simulasi komprehensif lengkap dengan timer server, passing grade resmi, dan pembahasan mendalam.'}
                          </p>

                          {/* Question Count & Duration Pill */}
                          <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px] tabular-nums">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-paper border border-line text-ink font-semibold tracking-wide">
                              <Clock className="w-3.5 h-3.5 text-[#7a7365]" />
                              <span>{totalDuration} MENIT</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#eae3d2] border border-[#d2c8b2] text-[#191713] font-bold tracking-wide">
                              <FileText className="w-3.5 h-3.5 text-[#7a7365]" />
                              <span>{totalQuestions} SOAL</span>
                            </span>
                          </div>

                          {/* Tryout Composition Breakdown */}
                          {pkg.tryouts.length > 0 && (
                            <div className="pt-3 border-t border-dashed border-[#d2c8b2] space-y-1.5">
                              <div className="font-mono text-[9px] uppercase tracking-wider text-[#7a7365]">
                                Lembar Tryout ({pkg.tryouts.length} Sesi):
                              </div>
                              {pkg.tryouts.map((t) => (
                                <div
                                  key={t.id}
                                  className="flex items-center justify-between font-mono text-[10px] text-[#4b463d] bg-[#eae3d2]/30 px-2 py-1 border border-[#d2c8b2]"
                                >
                                  <span className="flex items-center gap-1.5 font-sans font-medium text-[#191713] truncate max-w-[170px]">
                                    <BookOpen className="w-3 h-3 text-[#7a7365] shrink-0" />
                                    <span className="truncate">{t.title}</span>
                                  </span>
                                  <span className="font-mono font-bold text-[#191713] shrink-0">
                                    {t.totalQuestions} Butir · {t.durationMinutes}m
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Card Footer: Price & CTA Action Button */}
                        {FREE_BETA_MODE ? (
                          <div className="pt-4 mt-6 border-t border-[#191713] flex items-center justify-between gap-3 pl-1">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2f5a44]">
                              Akses Beta Terbuka
                            </span>
                            <div>{renderActionControl(pkg, false)}</div>
                          </div>
                        ) : (
                          <div className="pt-4 mt-6 border-t border-[#191713] flex items-end justify-between gap-3 pl-1">
                            <div>
                              <span className="block font-mono text-[9px] font-semibold tracking-widest text-[#7a7365] uppercase">
                                Biaya Akses
                              </span>
                              <div className="flex items-baseline gap-1.5">
                                {pkg.isFree ? (
                                  <span className="font-serif text-2xl font-bold text-[#2f5a44]">
                                    Gratis
                                  </span>
                                ) : (
                                  <>
                                    <span className="font-serif text-2xl font-bold text-[#191713]">
                                      Rp {effectivePrice.toLocaleString('id-ID')}
                                    </span>
                                    {hasDiscount && (
                                      <span className="font-mono text-xs text-[#7a7365] line-through">
                                        Rp {pkg.price.toLocaleString('id-ID')}
                                      </span>
                                    )}
                                  </>
                                )}
                              </div>
                            </div>

                            <div>{renderActionControl(pkg, false)}</div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Checkout Modal Integration */}
      {!FREE_BETA_MODE && (
        <CheckoutModal
          key={selectedPackage?.id || 'checkout-modal'}
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          packageData={selectedPackage}
          onPaymentSuccess={(packageId) => {
            setOwnedPackageIds((prev) => new Set([...prev, packageId]));
          }}
        />
      )}
    </div>
  );
}

export default CategorizedCatalog;
