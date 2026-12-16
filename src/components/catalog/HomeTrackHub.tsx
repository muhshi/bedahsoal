'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, FileText, Lock } from 'lucide-react';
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
  getCategoryMeta,
  getEditionBadgeMeta,
  pickFeaturedHomePackages,
  resolvePackageEdition,
  summarizeCatalogTracks,
} from '@/lib/catalog';

export interface HomeTrackHubProps {
  packages: PackageData[];
  userPackageIds?: string[];
}

export function HomeTrackHub({ packages, userPackageIds = [] }: HomeTrackHubProps) {
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [ownedPackageIds, setOwnedPackageIds] = useState<Set<string>>(() => {
    const initial = new Set<string>(userPackageIds);
    packages.forEach((pkg) => {
      if (pkg.isOwned) initial.add(pkg.id);
    });
    return initial;
  });

  const visiblePackages = packages.filter((pkg) =>
    isTrackVisible(pkg.examType || 'SKD_CPNS')
  );
  const tracks = summarizeCatalogTracks(visiblePackages);
  const featuredPackages = pickFeaturedHomePackages(visiblePackages, 3);

  const cpnsPackages = visiblePackages.filter(
    (pkg) => (pkg.examType || 'SKD_CPNS') === 'SKD_CPNS'
  );
  const cpnsEditionCards = [
    {
      key: '2026',
      indexLabel: '01 / EDISI 2026',
      title: 'Format 2026 KepmenPANRB',
      description:
        'Simulasi SKD CPNS 110 butir (TWK, TIU, TKP) selaras kisi-kisi terbaru KepmenPANRB 674/2026.',
      href: '/katalog?track=SKD_CPNS&edition=2026',
      accentColor: '#c4402a',
      items: cpnsPackages.filter((pkg) => resolvePackageEdition(pkg) === '2026'),
    },
    {
      key: 'CLASSIC',
      indexLabel: '02 / SIMULASI PENUH',
      title: 'Arsip Simulasi 110 Butir',
      description:
        'Paket tryout penuh 100 menit standar CAT BKN untuk melatih ketahanan konsentrasi dan manajemen waktu.',
      href: '/katalog?track=SKD_CPNS&edition=CLASSIC',
      accentColor: '#23415c',
      items: cpnsPackages.filter((pkg) => resolvePackageEdition(pkg) === 'CLASSIC'),
    },
    {
      key: 'DRILL',
      indexLabel: '03 / DRILL SUBTES',
      title: 'Latihan Intensif Subtes',
      description:
        'Latihan terarah fokus subtes TIU, TWK, atau TKP untuk menutup kelemahan spesifik lebih cepat.',
      href: '/katalog?track=SKD_CPNS&edition=DRILL',
      accentColor: '#2f5a44',
      items: cpnsPackages.filter((pkg) => resolvePackageEdition(pkg) === 'DRILL'),
    },
  ].map((card) => ({
    ...card,
    packageCount: card.items.length,
    totalQuestions: card.items.reduce(
      (sum, pkg) => sum + pkg.tryouts.reduce((tSum, t) => tSum + t.totalQuestions, 0),
      0
    ),
    hasFree: card.items.some((pkg) => pkg.isFree || (pkg.promoPrice ?? pkg.price) <= 0),
  }));

  const checkIsOwned = (pkg: PackageData) => {
    if (FREE_BETA_MODE) return true;
    if (pkg.isFree) return true;
    const effectivePrice = pkg.promoPrice ?? pkg.price;
    if (effectivePrice <= 0) return true;
    return ownedPackageIds.has(pkg.id) || !!pkg.isOwned;
  };

  return (
    <div className="space-y-14">
      {/* 1. Focused SKD CPNS Edition Cards (or 4 Track Cards when multi-track enabled) */}
      {FOCUS_CPNS_ONLY ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cpnsEditionCards.map((card) => (
            <Link
              key={card.key}
              href={card.href}
              className="group relative flex flex-col justify-between bg-[#fbf8f0] border border-[#191713] p-5 shadow-paper shadow-paper-hover transition-all duration-150"
            >
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5"
                style={{ backgroundColor: card.accentColor }}
              />

              <div className="pl-1 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 text-white"
                    style={{ backgroundColor: card.accentColor }}
                  >
                    {card.indexLabel}
                  </span>
                  {(FREE_BETA_MODE ? card.packageCount > 0 : card.hasFree) && (
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 border border-[#2f5a44] text-[#2f5a44] bg-[#2f5a44]/10">
                      {FREE_BETA_MODE ? 'Gratis Beta' : 'Ada Gratis'}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#191713] group-hover:text-[#c4402a] transition-colors leading-snug">
                  {card.title}
                </h3>

                <p className="font-sans text-xs text-[#4b463d] leading-relaxed line-clamp-3">
                  {card.description}
                </p>
              </div>

              <div className="pl-1 pt-4 mt-5 border-t border-dashed border-[#d2c8b2] flex items-center justify-between gap-2 font-mono text-[10.5px]">
                <span className="text-[#4b463d]">
                  <strong className="text-[#191713]">{card.packageCount} Paket</strong> ·{' '}
                  {card.totalQuestions} Butir
                </span>
                <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[#191713] group-hover:text-[#c4402a]">
                  <span>Buka Edisi</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tracks.map(({ meta, packageCount, totalQuestions, hasFree }) => (
            <Link
              key={meta.key}
              href={`/katalog?track=${meta.key}`}
              className="group relative flex flex-col justify-between bg-[#fbf8f0] border border-[#191713] p-5 shadow-paper shadow-paper-hover transition-all duration-150"
            >
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5"
                style={{ backgroundColor: meta.accentColor }}
              />

              <div className="pl-1 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 text-white"
                    style={{ backgroundColor: meta.accentColor }}
                  >
                    {meta.trackIndex}
                  </span>
                  {(FREE_BETA_MODE ? packageCount > 0 : hasFree) && (
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 border border-[#2f5a44] text-[#2f5a44] bg-[#2f5a44]/10">
                      {FREE_BETA_MODE ? 'Gratis Beta' : 'Ada Gratis'}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#191713] group-hover:text-[#c4402a] transition-colors leading-snug">
                  {meta.name}
                </h3>

                <p className="font-sans text-xs text-[#4b463d] leading-relaxed line-clamp-3">
                  {meta.description}
                </p>
              </div>

              <div className="pl-1 pt-4 mt-5 border-t border-dashed border-[#d2c8b2] flex items-center justify-between gap-2 font-mono text-[10.5px]">
                <span className="text-[#4b463d]">
                  <strong className="text-[#191713]">{packageCount} Paket</strong> · {totalQuestions}{' '}
                  Butir
                </span>
                <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[#191713] group-hover:text-[#c4402a]">
                  <span>Buka Jalur</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* 2. Featured 2026 Format Terbaru Showcase (Max 3 Packages) */}
      {featuredPackages.length > 0 && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#191713] pb-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#c4402a]">
                <span className="inline-block w-2 h-2 bg-[#c4402a]" />
                <span>Rekomendasi Utama · KepmenPANRB 674/2026</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#191713] mt-1">
                Paket Sorotan <span className="italic font-normal text-[#c4402a]">Format 2026</span>
              </h3>
            </div>

            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#191713] bg-[#fbf8f0] hover:bg-[#191713] hover:text-[#fbf8f0] font-mono text-xs font-bold uppercase tracking-wider text-[#191713] shadow-paper transition self-start sm:self-auto"
            >
              <span>Buka Katalog Lengkap ({visiblePackages.length} Paket)</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPackages.map((pkg, idx) => {
              const meta = getCategoryMeta(pkg.examType);
              const isOwned = checkIsOwned(pkg);
              const effectivePrice = pkg.promoPrice ?? pkg.price;
              const hasDiscount = pkg.promoPrice !== null && pkg.promoPrice < pkg.price;
              const totalQuestions = pkg.tryouts.reduce((sum, t) => sum + t.totalQuestions, 0);
              const totalDuration = pkg.tryouts.reduce((sum, t) => sum + t.durationMinutes, 0);
              const editionBadge = getEditionBadgeMeta(resolvePackageEdition(pkg));

              return (
                <article
                  key={pkg.id}
                  className="relative flex flex-col justify-between bg-[#fbf8f0] border border-[#191713] p-5 sm:p-6 shadow-paper shadow-paper-hover transition-all duration-150 group"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1.5"
                    style={{ backgroundColor: meta.accentColor }}
                  />

                  <div className="space-y-3.5 pl-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] font-bold tracking-wider text-[#7a7365]">
                          0{idx + 1} / {meta.shortName}
                        </span>
                        <span
                          className={`font-mono text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 border ${editionBadge.toneClass}`}
                        >
                          {editionBadge.label}
                        </span>
                      </div>
                      {FREE_BETA_MODE ? (
                        <StampBadge label="GRATIS BETA" variant="green" rotate={-2} />
                      ) : (
                        <StampBadge
                          label={
                            pkg.isFree
                              ? 'GRATIS'
                              : isOwned
                              ? 'DIMILIKI'
                              : hasDiscount
                              ? 'PROMO'
                              : 'RESMI'
                          }
                          variant={pkg.isFree || isOwned ? 'green' : hasDiscount ? 'red' : 'neutral'}
                          rotate={-2}
                        />
                      )}
                    </div>

                    <h4 className="font-serif text-xl font-bold text-[#191713] leading-snug group-hover:text-[#c4402a] transition-colors">
                      {pkg.title}
                    </h4>

                    <p className="font-sans text-xs text-[#4b463d] line-clamp-3 leading-relaxed">
                      {pkg.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#eae3d2] border border-[#d2c8b2] text-[#191713] font-bold">
                        <Clock className="w-3.5 h-3.5 text-[#7a7365]" />
                        <span>{totalDuration} MENIT</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#eae3d2] border border-[#d2c8b2] text-[#191713] font-bold">
                        <FileText className="w-3.5 h-3.5 text-[#7a7365]" />
                        <span>{totalQuestions} SOAL</span>
                      </span>
                    </div>
                  </div>

                  {FREE_BETA_MODE ? (
                    <div className="pt-4 mt-5 border-t border-[#191713] flex items-center justify-between gap-3 pl-1">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2f5a44]">
                        Akses Beta Terbuka
                      </span>
                      <StartExamButton
                        tryoutId={pkg.tryouts[0]?.id || 'tryout-skd-2026-prediksi-1'}
                        label="Mulai Ujian"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#191713] text-[#fbf8f0] hover:bg-[#23415c] border border-[#191713] shadow-paper transition cursor-pointer"
                      />
                    </div>
                  ) : (
                    <div className="pt-4 mt-5 border-t border-[#191713] flex items-end justify-between gap-3 pl-1">
                      <div>
                        <span className="block font-mono text-[9px] font-semibold tracking-widest text-[#7a7365] uppercase">
                          Biaya Akses
                        </span>
                        {pkg.isFree ? (
                          <span className="font-serif text-2xl font-bold text-[#2f5a44]">Gratis</span>
                        ) : (
                          <span className="font-serif text-2xl font-bold text-[#191713]">
                            Rp {effectivePrice.toLocaleString('id-ID')}
                          </span>
                        )}
                      </div>

                      {isOwned ? (
                        <StartExamButton
                          tryoutId={pkg.tryouts[0]?.id || 'tryout-skd-2026-prediksi-1'}
                          label="Mulai Ujian"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#191713] text-[#fbf8f0] hover:bg-[#23415c] border border-[#191713] shadow-paper transition cursor-pointer"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPackage(pkg);
                            setIsCheckoutOpen(true);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-[#c4402a] text-white hover:bg-[#9c2f1e] border border-[#191713] shadow-paper transition cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5 text-white/80" />
                          <span>Beli Paket</span>
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {!FREE_BETA_MODE && (
        <CheckoutModal
          key={selectedPackage?.id || 'home-checkout-modal'}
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

export default HomeTrackHub;
