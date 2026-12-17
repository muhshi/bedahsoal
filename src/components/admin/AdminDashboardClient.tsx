'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  CheckCircle2,
  MessageSquare,
  Flag,
  Package,
  CreditCard,
  ShieldCheck,
  RefreshCw,
  Eye,
  TrendingUp,
  Smartphone,
  Globe,
  BarChart3,
  AlertTriangle,
} from 'lucide-react';
import { UserNav } from '@/components/auth/UserNav';
import { StampBadge } from '@/components/ui/StampBadge';
import type { AdminAnalyticsSummary } from '@/lib/admin-analytics';

export interface AdminMetrics {
  totalUsers: number;
  completedSessions: number;
  passedSessions: number;
  passRate: number;
  totalPackages: number;
  totalQuestions: number;
  totalFeedbacks: number;
  avgUiFlowRating: number;
  avgDifficultyRating: number;
  openReports: number;
}

export interface AdminFeedbackItem {
  id: string;
  examSessionId: string;
  uiFlowRating: number | null;
  difficultyRating: number;
  suggestion: string;
  createdAt: string;
  user: { name: string | null; email: string | null } | null;
  examSession: {
    id: string;
    totalScore: number;
    isPassed: boolean;
    tryout: { title: string } | null;
  } | null;
}

export interface AdminReportItem {
  id: string;
  questionId: string;
  category: string;
  note: string;
  status: 'OPEN' | 'RESOLVED' | 'DISMISSED';
  createdAt: string;
  resolvedAt: string | null;
  user: { name: string | null; email: string | null } | null;
  question: {
    id: string;
    orderNumber: number;
    category: string;
    subTopic: string | null;
    text: string;
    tryout: { id: string; title: string } | null;
  } | null;
}

export interface AdminPackageStat {
  id: string;
  slug: string;
  title: string;
  examType: string;
  price: number;
  isFree: boolean;
  isActive: boolean;
  totalQuestions: number;
  totalSessions: number;
  avgDifficulty: number;
  feedbackCount: number;
}

export interface AdminTransactionItem {
  id: string;
  merchantOrderId: string;
  amount: number;
  status: string;
  paymentMethod: string | null;
  createdAt: string;
  user: { name: string | null; email: string | null } | null;
  packageTitle: string;
}

interface AdminDashboardClientProps {
  metrics: AdminMetrics;
  feedbacks: AdminFeedbackItem[];
  reports: AdminReportItem[];
  packages: AdminPackageStat[];
  recentTransactions: AdminTransactionItem[];
  analytics: AdminAnalyticsSummary;
}

const REPORT_CATEGORY_LABEL: Record<string, string> = {
  TYPO: 'Typo / Bahasa',
  WRONG_KEY: 'Kunci Keliru',
  UNCLEAR_EXPLANATION: 'Pembahasan Kurang Jelas',
  BROKEN_MEDIA: 'Gambar / Rumus Rusak',
  OTHER: 'Lainnya',
};

export function AdminDashboardClient({
  metrics: initialMetrics,
  feedbacks: initialFeedbacks,
  reports: initialReports,
  packages: initialPackages,
  recentTransactions: initialTransactions,
  analytics: initialAnalytics,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<
    'analytics' | 'overview' | 'feedback' | 'reports' | 'packages'
  >('analytics');
  const [metrics, setMetrics] = useState(initialMetrics);
  const [feedbacks, setFeedbacks] = useState(initialFeedbacks);
  const [reports, setReports] = useState(initialReports);
  const [packages, setPackages] = useState(initialPackages);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [reportFilter, setReportFilter] = useState<'ALL' | 'OPEN' | 'RESOLVED' | 'DISMISSED'>('ALL');
  const [busyReportId, setBusyReportId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const [ovRes, fbRes, repRes] = await Promise.all([
        fetch('/api/admin/overview'),
        fetch('/api/admin/feedback'),
        fetch('/api/admin/reports'),
      ]);
      if (ovRes.ok) {
        const ov = await ovRes.json();
        setMetrics(ov.metrics);
        setPackages(ov.packages);
        setTransactions(ov.recentTransactions);
        if (ov.analytics) setAnalytics(ov.analytics);
      }
      if (fbRes.ok) {
        const fb = await fbRes.json();
        setFeedbacks(fb.items || []);
      }
      if (repRes.ok) {
        const rep = await repRes.json();
        setReports(rep.items || []);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const handleUpdateReportStatus = async (
    reportId: string,
    status: 'OPEN' | 'RESOLVED' | 'DISMISSED'
  ) => {
    setBusyReportId(reportId);
    try {
      const res = await fetch(`/api/admin/reports/${reportId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setReports((prev) =>
          prev.map((r) =>
            r.id === reportId
              ? { ...r, status, resolvedAt: status === 'OPEN' ? null : new Date().toISOString() }
              : r
          )
        );
        setMetrics((prev) => {
          const target = reports.find((r) => r.id === reportId);
          if (!target) return prev;
          let delta = 0;
          if (target.status === 'OPEN' && status !== 'OPEN') delta = -1;
          if (target.status !== 'OPEN' && status === 'OPEN') delta = 1;
          return { ...prev, openReports: Math.max(0, prev.openReports + delta) };
        });
      }
    } finally {
      setBusyReportId(null);
    }
  };

  const filteredReports = reports.filter((r) =>
    reportFilter === 'ALL' ? true : r.status === reportFilter
  );

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <UserNav activeTab="admin" />

      <div className="border-b border-line bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-3 mb-2">
              <Link href="/" className="hover:text-ink">
                Beranda
              </Link>
              <span>/</span>
              <span className="text-ink font-semibold">Panel Admin</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-ink flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-red-stamp shrink-0" aria-hidden="true" />
              <span>Kontrol &amp; Evaluasi BedahSoal</span>
            </h1>
            <p className="font-sans text-sm text-ink-2 mt-1.5 max-w-2xl">
              Pantau umpan balik peserta uji coba, laporan kualitas butir soal, statistik kesulitan per paket, dan log transaksi.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-2 h-10 px-4 border border-ink bg-white hover:bg-ink hover:text-paper font-mono text-xs font-semibold uppercase tracking-wider transition cursor-pointer self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Segarkan Data</span>
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 flex-1">
        {/* KPI Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="editorial-card p-5">
            <div className="flex items-center justify-between text-ink-3 text-xs font-medium">
              <span>Trafik Hari Ini</span>
              <Eye className="w-4 h-4 text-red-stamp" />
            </div>
            <div className="font-serif text-3xl font-bold text-ink mt-2 tabular-nums">
              {analytics.traffic.visitorsToday}
            </div>
            <div className="font-mono text-[11px] text-ink-3 mt-1 tabular-nums">
              {analytics.traffic.viewsToday} views · {analytics.traffic.visitors7d} unik (7h)
            </div>
          </div>

          <div className="editorial-card p-5">
            <div className="flex items-center justify-between text-ink-3 text-xs font-medium">
              <span>Total Peserta</span>
              <Users className="w-4 h-4" />
            </div>
            <div className="font-serif text-3xl font-bold text-ink mt-2 tabular-nums">
              {metrics.totalUsers}
            </div>
            <div className="font-mono text-[11px] text-ink-3 mt-1">Akun terdaftar</div>
          </div>

          <div className="editorial-card p-5">
            <div className="flex items-center justify-between text-ink-3 text-xs font-medium">
              <span>Sesi Selesai</span>
              <CheckCircle2 className="w-4 h-4 text-green-stamp" />
            </div>
            <div className="font-serif text-3xl font-bold text-ink mt-2 tabular-nums">
              {metrics.completedSessions}
            </div>
            <div className="font-mono text-[11px] text-green-stamp font-semibold mt-1 tabular-nums">
              {metrics.passRate}% lulus PG
            </div>
          </div>

          <div className="editorial-card p-5">
            <div className="flex items-center justify-between text-ink-3 text-xs font-medium">
              <span>Rating UI &amp; Alur</span>
              <MessageSquare className="w-4 h-4 text-blue-ink" />
            </div>
            <div className="font-serif text-3xl font-bold text-ink mt-2 tabular-nums">
              {metrics.avgUiFlowRating || '—'}
              <span className="text-sm font-mono font-normal text-ink-3">/5</span>
            </div>
            <div className="font-mono text-[11px] text-ink-3 mt-1 tabular-nums">
              {metrics.totalFeedbacks} feedback total
            </div>
          </div>

          <div className="editorial-card p-5">
            <div className="flex items-center justify-between text-ink-3 text-xs font-medium">
              <span>Kesulitan Soal</span>
              <Package className="w-4 h-4 text-amber-flag" />
            </div>
            <div className="font-serif text-3xl font-bold text-ink mt-2 tabular-nums">
              {metrics.avgDifficultyRating || '—'}
              <span className="text-sm font-mono font-normal text-ink-3">/5</span>
            </div>
            <div className="font-mono text-[11px] text-ink-3 mt-1">3.0 = Pas standar BKN</div>
          </div>

          <div className="editorial-card p-5">
            <div className="flex items-center justify-between text-ink-3 text-xs font-medium">
              <span>Laporan Soal</span>
              <Flag className="w-4 h-4 text-red-stamp" />
            </div>
            <div className="font-serif text-3xl font-bold text-red-stamp mt-2 tabular-nums">
              {metrics.openReports}
            </div>
            <div className="font-mono text-[11px] text-ink-3 mt-1">Menunggu verifikasi</div>
          </div>
        </div>

        {/* Admin Section Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-line pb-4"
          role="tablist"
          aria-label="Navigasi panel admin"
        >
          {[
            { key: 'analytics', label: 'Trafik & Analitik', count: analytics.traffic.views30d },
            { key: 'overview', label: 'Ringkasan Paket', count: packages.length },
            { key: 'feedback', label: 'Feedback Peserta', count: feedbacks.length },
            { key: 'reports', label: 'Laporan Soal', count: metrics.openReports },
            { key: 'packages', label: 'Transaksi Duitku', count: transactions.length },
          ].map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-4 py-2 border font-mono text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                  active
                    ? 'border-ink bg-ink text-paper shadow-paper'
                    : 'border-line-strong bg-white text-ink-2 hover:border-ink hover:text-ink'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] tabular-nums border ${
                    active
                      ? 'border-paper/30 text-paper'
                      : 'border-line bg-paper text-ink-2'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 0: Trafik Pengunjung, Conversion Funnel & Analisis CBT */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Row 1: 14-Day Traffic Trend + Traffic Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 editorial-card p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-red-stamp" aria-hidden="true" />
                      <span>Tren Trafik 14 Hari Terakhir</span>
                    </h2>
                    <p className="font-sans text-xs text-ink-2 mt-0.5">
                      Kunjungan halaman (bar terang) dan pengunjung unik harian (bar gelap) dalam WIB.
                    </p>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
                    <div>
                      <span className="text-ink-3 block text-[10px] uppercase">7 Hari</span>
                      <strong className="text-ink">{analytics.traffic.views7d}</strong>{' '}
                      <span className="text-ink-3">({analytics.traffic.visitors7d} unik)</span>
                    </div>
                    <div className="border-l border-line pl-4">
                      <span className="text-ink-3 block text-[10px] uppercase">30 Hari</span>
                      <strong className="text-ink">{analytics.traffic.views30d}</strong>{' '}
                      <span className="text-ink-3">({analytics.traffic.visitors30d} unik)</span>
                    </div>
                  </div>
                </div>

                {/* Editorial 14-day Bar Chart */}
                {(() => {
                  const maxViews = Math.max(
                    1,
                    ...analytics.traffic.daily14d.map((d) => d.views)
                  );
                  return (
                    <div className="pt-2">
                      <div className="grid grid-cols-14 gap-1.5 sm:gap-2 items-end h-44 border-b border-line pb-2">
                        {analytics.traffic.daily14d.map((day) => {
                          const viewPct = Math.round((day.views / maxViews) * 100);
                          const visitorPct = Math.round((day.visitors / maxViews) * 100);
                          return (
                            <div
                              key={day.isoDate}
                              className="flex flex-col items-center justify-end h-full group relative"
                              title={`${day.date}: ${day.views} views, ${day.visitors} pengunjung unik`}
                            >
                              <div className="w-full flex items-end justify-center gap-0.5 h-36">
                                <div
                                  className="w-1/2 bg-line-strong transition-all group-hover:bg-red-stamp/60"
                                  style={{ height: `${Math.max(day.views > 0 ? 6 : 2, viewPct)}%` }}
                                />
                                <div
                                  className="w-1/2 bg-ink transition-all group-hover:bg-red-stamp"
                                  style={{
                                    height: `${Math.max(day.visitors > 0 ? 6 : 0, visitorPct)}%`,
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="grid grid-cols-7 gap-1 pt-2 font-mono text-[10px] text-ink-3">
                        {analytics.traffic.daily14d
                          .filter((_, idx) => idx % 2 === 0)
                          .map((day) => (
                            <span key={day.isoDate} className="truncate">
                              {day.date}
                            </span>
                          ))}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Conversion Funnel */}
              <div className="lg:col-span-4 editorial-card p-6 space-y-4">
                <div className="border-b border-line pb-3">
                  <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-ink" aria-hidden="true" />
                    <span>Corong Konversi</span>
                  </h2>
                  <p className="font-sans text-xs text-ink-2 mt-0.5">
                    Perjalanan pengunjung sampai menyelesaikan tryout &amp; mengisi feedback.
                  </p>
                </div>

                <div className="space-y-3">
                  {analytics.funnel.steps.map((step, idx) => {
                    const maxCount = Math.max(
                      1,
                      ...analytics.funnel.steps.map((s) => s.count)
                    );
                    const widthPct = Math.max(
                      step.count > 0 ? 8 : 0,
                      Math.round((step.count / maxCount) * 100)
                    );
                    return (
                      <div key={step.label} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-sans font-medium text-ink">
                            {idx + 1}. {step.label}
                          </span>
                          <span className="font-mono tabular-nums font-bold text-ink">
                            {step.count}
                            {step.conversionPct !== null && (
                              <span className="ml-1.5 font-normal text-ink-3">
                                ({step.conversionPct}%)
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-paper-2 border border-line overflow-hidden">
                          <div
                            className={`h-full ${
                              idx === 0
                                ? 'bg-blue-ink'
                                : idx === 3
                                ? 'bg-green-stamp'
                                : 'bg-ink'
                            }`}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-line grid grid-cols-2 gap-3 font-mono text-xs tabular-nums">
                  <div className="bg-paper border border-line p-2.5">
                    <span className="block text-[10px] uppercase text-ink-3">Completion Rate</span>
                    <strong className="text-base text-green-stamp">
                      {analytics.funnel.completionRatePct}%
                    </strong>
                    <span className="block text-[10px] text-ink-3">
                      {analytics.funnel.abandonedSessions} sesi hangus
                    </span>
                  </div>
                  <div className="bg-paper border border-line p-2.5">
                    <span className="block text-[10px] uppercase text-ink-3">Mode Dipilih</span>
                    <strong className="text-sm text-ink">
                      {analytics.funnel.simulasiSessions} Sim · {analytics.funnel.latihanSessions} Lat
                    </strong>
                    <span className="block text-[10px] text-ink-3">
                      Total {analytics.funnel.totalStartedSessions} sesi
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Sources, Pages, Devices */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Top Referrers / Sources */}
              <div className="editorial-card p-5 space-y-3.5">
                <h3 className="font-serif text-lg font-bold text-ink flex items-center gap-2 border-b border-line pb-2.5">
                  <Globe className="w-4 h-4 text-red-stamp" aria-hidden="true" />
                  <span>Sumber Trafik (30h)</span>
                </h3>
                {analytics.traffic.topSources.length === 0 ? (
                  <p className="font-sans text-xs text-ink-3">
                    Belum ada data kunjungan tercatat. Kunjungan mulai direkam otomatis setelah deploy.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {analytics.traffic.topSources.map((src) => (
                      <div key={src.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-sans font-medium text-ink truncate">{src.label}</span>
                          <span className="font-mono tabular-nums text-ink-2">
                            {src.count} ({src.percentage}%)
                          </span>
                        </div>
                        <div className="h-1.5 bg-paper-2 overflow-hidden">
                          <div className="h-full bg-red-stamp" style={{ width: `${src.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Top Pages */}
              <div className="editorial-card p-5 space-y-3.5">
                <h3 className="font-serif text-lg font-bold text-ink flex items-center gap-2 border-b border-line pb-2.5">
                  <Eye className="w-4 h-4 text-blue-ink" aria-hidden="true" />
                  <span>Halaman Terpopuler (30h)</span>
                </h3>
                {analytics.traffic.topPages.length === 0 ? (
                  <p className="font-sans text-xs text-ink-3">Belum ada kunjungan halaman tercatat.</p>
                ) : (
                  <div className="space-y-2.5">
                    {analytics.traffic.topPages.map((pg) => (
                      <div key={pg.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-mono text-ink truncate">{pg.label}</span>
                          <span className="font-mono tabular-nums text-ink-2">
                            {pg.count} ({pg.percentage}%)
                          </span>
                        </div>
                        <div className="h-1.5 bg-paper-2 overflow-hidden">
                          <div className="h-full bg-blue-ink" style={{ width: `${pg.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Device Split */}
              <div className="editorial-card p-5 space-y-3.5">
                <h3 className="font-serif text-lg font-bold text-ink flex items-center gap-2 border-b border-line pb-2.5">
                  <Smartphone className="w-4 h-4 text-green-stamp" aria-hidden="true" />
                  <span>Perangkat Pengunjung</span>
                </h3>
                {analytics.traffic.devices.length === 0 ? (
                  <p className="font-sans text-xs text-ink-3">Belum ada data perangkat tercatat.</p>
                ) : (
                  <div className="space-y-2.5">
                    {analytics.traffic.devices.map((dev) => (
                      <div key={dev.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-mono font-semibold text-ink">{dev.label}</span>
                          <span className="font-mono tabular-nums text-ink-2">
                            {dev.count} ({dev.percentage}%)
                          </span>
                        </div>
                        <div className="h-1.5 bg-paper-2 overflow-hidden">
                          <div className="h-full bg-green-stamp" style={{ width: `${dev.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Row 3: CBT Subtest Averages & Hardest Sub-Topics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 editorial-card p-6 space-y-4">
                <div className="border-b border-line pb-3">
                  <h3 className="font-serif text-lg font-bold text-ink">
                    Rata-Rata Skor Subtes vs Passing Grade
                  </h3>
                  <p className="font-sans text-xs text-ink-2 mt-0.5">
                    Kalibrasi empiris dari seluruh sesi SKD selesai (PG: TWK 65 · TIU 80 · TKP 166).
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: 'TWK', val: analytics.cbt.avgTwkScore, pg: 65, max: 150 },
                    { label: 'TIU', val: analytics.cbt.avgTiuScore, pg: 80, max: 175 },
                    { label: 'TKP', val: analytics.cbt.avgTkpScore, pg: 166, max: 225 },
                  ].map((s) => {
                    const meets = s.val >= s.pg;
                    return (
                      <div key={s.label} className="border border-line bg-paper p-3.5">
                        <span className="font-mono text-[11px] font-bold text-ink-3 block">
                          {s.label}
                        </span>
                        <strong
                          className={`font-serif text-2xl font-bold block mt-1 tabular-nums ${
                            s.val === 0
                              ? 'text-ink-3'
                              : meets
                              ? 'text-green-stamp'
                              : 'text-red-stamp'
                          }`}
                        >
                          {s.val || '—'}
                        </strong>
                        <span className="font-mono text-[10px] text-ink-3 block mt-1 tabular-nums">
                          PG {s.pg} / {s.max}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 editorial-card p-6 space-y-4">
                <div className="border-b border-line pb-3">
                  <h3 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-flag" aria-hidden="true" />
                    <span>Top Sub-Topik Tersulit (Akurasi Terendah)</span>
                  </h3>
                  <p className="font-sans text-xs text-ink-2 mt-0.5">
                    Materi yang paling sering menjatuhkan peserta berdasarkan jawaban riil (minimal 3 percobaan).
                  </p>
                </div>

                {analytics.cbt.hardestTopics.length === 0 ? (
                  <p className="font-sans text-xs text-ink-3">
                    Belum cukup data jawaban sesi selesai untuk memetakan sub-topik tersulit.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {analytics.cbt.hardestTopics.map((topic) => (
                      <div key={`${topic.category}-${topic.subTopic}`} className="border border-line bg-paper p-3 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase text-ink-3">
                            {topic.category}
                          </span>
                          <span
                            className={`font-mono text-xs font-bold tabular-nums ${
                              topic.avgAccuracyPct < 50
                                ? 'text-red-stamp'
                                : topic.avgAccuracyPct < 70
                                ? 'text-amber-flag'
                                : 'text-green-stamp'
                            }`}
                          >
                            {topic.avgAccuracyPct}%
                          </span>
                        </div>
                        <div className="font-sans text-xs font-semibold text-ink truncate" title={topic.subTopic}>
                          {topic.subTopic}
                        </div>
                        <div className="h-1.5 bg-paper-2 overflow-hidden">
                          <div
                            className={`h-full ${
                              topic.avgAccuracyPct < 50
                                ? 'bg-red-stamp'
                                : topic.avgAccuracyPct < 70
                                ? 'bg-amber-flag'
                                : 'bg-green-stamp'
                            }`}
                            style={{ width: `${topic.avgAccuracyPct}%` }}
                          />
                        </div>
                        <div className="font-mono text-[10px] text-ink-3 tabular-nums">
                          {topic.attempts} jawaban tercatat
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 1: Ringkasan Paket & Kalibrasi Kesulitan */}
        {activeTab === 'overview' && (
          <div className="editorial-card overflow-x-auto">
            <div className="p-5 border-b border-line flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold text-ink">
                  Bank Soal &amp; Kalibrasi Kesulitan per Paket
                </h2>
                <p className="font-sans text-xs text-ink-2 mt-0.5">
                  Total {metrics.totalQuestions.toLocaleString('id-ID')} butir soal aktif di {metrics.totalPackages} paket.
                </p>
              </div>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-paper-2 border-b border-line font-mono text-[11px] uppercase tracking-wider text-ink-3">
                  <th className="py-3 px-4">Paket Tryout</th>
                  <th className="py-3 px-4">Jalur</th>
                  <th className="py-3 px-4 text-right">Soal</th>
                  <th className="py-3 px-4 text-right">Sesi</th>
                  <th className="py-3 px-4 text-right">Rerata Kesulitan</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {packages.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-paper transition">
                    <td className="py-3.5 px-4">
                      <div className="font-serif font-bold text-ink">{pkg.title}</div>
                      <div className="font-mono text-[11px] text-ink-3">{pkg.slug}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-ink-2">{pkg.examType}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-right tabular-nums">
                      {pkg.totalQuestions}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-right tabular-nums">
                      {pkg.totalSessions}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-right tabular-nums">
                      {pkg.feedbackCount > 0 ? (
                        <span className="font-bold text-ink">
                          {pkg.avgDifficulty}/5{' '}
                          <span className="font-normal text-ink-3">({pkg.feedbackCount})</span>
                        </span>
                      ) : (
                        <span className="text-ink-3">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <StampBadge
                        label={pkg.isActive ? 'AKTIF' : 'NONAKTIF'}
                        variant={pkg.isActive ? 'green' : 'neutral'}
                        rotate={0}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: Feedback Peserta */}
        {activeTab === 'feedback' && (
          <div className="editorial-card divide-y divide-line">
            <div className="p-5 bg-paper-2/60">
              <h2 className="font-serif text-xl font-bold text-ink">
                Umpan Balik Peserta Uji Coba
              </h2>
              <p className="font-sans text-xs text-ink-2 mt-0.5">
                Rating UI/Flow hanya muncul di sesi perdana tiap peserta; rating kesulitan soal tercatat di setiap sesi.
              </p>
            </div>
            {feedbacks.length === 0 ? (
              <div className="p-10 text-center font-sans text-sm text-ink-3">
                Belum ada feedback peserta yang masuk.
              </div>
            ) : (
              feedbacks.map((fb) => (
                <div key={fb.id} className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-serif font-bold text-ink">
                        {fb.user?.name || 'Peserta'}
                      </span>
                      <span className="font-mono text-xs text-ink-3 ml-2">
                        {fb.user?.email || ''}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-ink-3">
                      {formatDate(fb.createdAt)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums">
                    <span className="border border-line-strong bg-paper px-2 py-0.5 text-ink">
                      Paket: {fb.examSession?.tryout?.title || 'Tryout'}
                    </span>
                    <span className="border border-blue-ink/40 bg-blue-ink/10 px-2 py-0.5 text-blue-ink font-semibold">
                      UI/Alur: {fb.uiFlowRating !== null ? `${fb.uiFlowRating}/5` : 'Sudah dinilai'}
                    </span>
                    <span className="border border-amber-flag/40 bg-amber-flag/10 px-2 py-0.5 text-amber-flag font-semibold">
                      Kesulitan Soal: {fb.difficultyRating}/5
                    </span>
                    {fb.examSession && (
                      <span className="border border-line px-2 py-0.5 text-ink-2">
                        Skor: {fb.examSession.totalScore} ({fb.examSession.isPassed ? 'Lulus PG' : 'Belum PG'})
                      </span>
                    )}
                  </div>

                  {fb.suggestion ? (
                    <p className="font-sans text-sm text-ink leading-relaxed bg-paper border border-line p-3">
                      {fb.suggestion}
                    </p>
                  ) : (
                    <p className="font-sans text-xs italic text-ink-3">
                      Tanpa catatan tambahan (sesi lanjutan).
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: Laporan Soal */}
        {activeTab === 'reports' && (
          <div className="editorial-card">
            <div className="p-5 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-paper-2/60">
              <div>
                <h2 className="font-serif text-xl font-bold text-ink">
                  Laporan Masalah Butir Soal
                </h2>
                <p className="font-sans text-xs text-ink-2 mt-0.5">
                  Verifikasi typo, kunci jawaban, atau gambar rusak yang dilaporkan peserta.
                </p>
              </div>
              <div className="inline-flex border border-line-strong bg-paper p-0.5 font-mono text-[11px] uppercase">
                {(['ALL', 'OPEN', 'RESOLVED', 'DISMISSED'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setReportFilter(st)}
                    className={`px-3 py-1 cursor-pointer font-semibold transition ${
                      reportFilter === st ? 'bg-ink text-paper' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredReports.length === 0 ? (
              <div className="p-10 text-center font-sans text-sm text-ink-3">
                Tidak ada laporan soal pada status ini.
              </div>
            ) : (
              <div className="divide-y divide-line">
                {filteredReports.map((rep) => (
                  <div key={rep.id} className="p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <span className="border border-red-stamp/40 bg-red-stamp/10 px-2 py-0.5 font-bold text-red-stamp">
                            {REPORT_CATEGORY_LABEL[rep.category] || rep.category}
                          </span>
                          <span className="text-ink font-semibold">
                            {rep.question?.tryout?.title || 'Tryout'} · Soal #{rep.question?.orderNumber ?? '-'} ({rep.question?.category})
                          </span>
                        </div>
                        <p className="font-sans text-xs text-ink-3 line-clamp-2 max-w-3xl">
                          {rep.question?.text}
                        </p>
                      </div>

                      <StampBadge
                        label={rep.status}
                        variant={
                          rep.status === 'OPEN'
                            ? 'red'
                            : rep.status === 'RESOLVED'
                            ? 'green'
                            : 'neutral'
                        }
                        rotate={0}
                      />
                    </div>

                    <p className="font-sans text-sm text-ink bg-paper border border-line p-3">
                      {rep.note}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="font-mono text-[11px] text-ink-3">
                        Pelapor: {rep.user?.name || 'Peserta'} ({rep.user?.email || '-'}) ·{' '}
                        {formatDate(rep.createdAt)}
                      </span>

                      <div className="flex items-center gap-2">
                        {rep.status !== 'RESOLVED' && (
                          <button
                            type="button"
                            disabled={busyReportId === rep.id}
                            onClick={() => handleUpdateReportStatus(rep.id, 'RESOLVED')}
                            className="px-3 py-1.5 border border-green-stamp bg-green-stamp text-paper font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-ink hover:border-ink transition cursor-pointer disabled:opacity-50"
                          >
                            Tandai Selesai
                          </button>
                        )}
                        {rep.status !== 'DISMISSED' && (
                          <button
                            type="button"
                            disabled={busyReportId === rep.id}
                            onClick={() => handleUpdateReportStatus(rep.id, 'DISMISSED')}
                            className="px-3 py-1.5 border border-line-strong bg-white text-ink-2 font-mono text-[11px] font-semibold uppercase tracking-wider hover:border-ink hover:text-ink transition cursor-pointer disabled:opacity-50"
                          >
                            Abaikan
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Transaksi Duitku */}
        {activeTab === 'packages' && (
          <div className="editorial-card overflow-x-auto">
            <div className="p-5 border-b border-line flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-ink-2" />
              <h2 className="font-serif text-xl font-bold text-ink">
                Riwayat Transaksi Terbaru
              </h2>
            </div>
            {transactions.length === 0 ? (
              <div className="p-10 text-center font-sans text-sm text-ink-3">
                Belum ada transaksi berbayar (saat ini masih dalam mode Beta Gratis).
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-paper-2 border-b border-line font-mono text-[11px] uppercase tracking-wider text-ink-3">
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Peserta</th>
                    <th className="py-3 px-4">Paket</th>
                    <th className="py-3 px-4 text-right">Nominal</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-paper">
                      <td className="py-3 px-4 font-mono text-xs text-ink">{tx.merchantOrderId}</td>
                      <td className="py-3 px-4 font-sans text-xs text-ink-2">
                        {tx.user?.name || '-'} ({tx.user?.email || '-'})
                      </td>
                      <td className="py-3 px-4 font-sans text-xs text-ink">{tx.packageTitle}</td>
                      <td className="py-3 px-4 font-mono text-xs text-right tabular-nums">
                        Rp {tx.amount.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <StampBadge
                          label={tx.status}
                          variant={
                            tx.status === 'SUCCESS'
                              ? 'green'
                              : tx.status === 'PENDING'
                              ? 'amber'
                              : 'red'
                          }
                          rotate={0}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboardClient;
