'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Trophy,
  Bookmark,
  Trash2,
} from 'lucide-react';
import { UserNav } from '@/components/auth/UserNav';
import { LeaderboardView } from '@/components/leaderboard/LeaderboardView';
import { StampBadge } from '@/components/ui/StampBadge';
import { MathRenderer } from '@/components/exam/MathRenderer';
import type { TopicDiagnostic } from '@/lib/diagnostics';

export interface SavedBookmarkItem {
  id: string;
  questionId: string;
  orderNumber: number;
  category: string;
  subTopic: string | null;
  text: string;
  explanation: string | null;
  tryoutTitle: string;
  createdAt: string;
}

interface SessionItem {
  id: string;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'EXPIRED';
  mode: string;
  hasFeedback?: boolean;
  totalScore: number | null;
  isPassed: boolean;
  startedAt: string;
  finishedAt: string | null;
  scoreBknBreakdown?: any;
  scoreNegativeBreakdown?: any;
  subtestScores?: Record<string, number> | null;
  tryout: {
    id: string;
    title: string;
    examType: string;
    durationMinutes: number;
    totalQuestions: number;
  };
}

interface DashboardClientProps {
  user: {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  stats: {
    total: number;
    completed: number;
    passed: number;
    averageScore: number;
    highestScore: number;
  };
  sessions: SessionItem[];
  diagnostics?: TopicDiagnostic[];
  rhythmDays?: number[];
  bookmarks?: SavedBookmarkItem[];
}

export function DashboardClient({
  user,
  stats,
  sessions,
  diagnostics = [],
  rhythmDays = [],
  bookmarks = [],
}: DashboardClientProps) {
  const [filter, setFilter] = useState<'ALL' | 'COMPLETED' | 'IN_PROGRESS'>('ALL');
  const [leaderboardTarget, setLeaderboardTarget] = useState<{ tryoutId: string; title: string } | null>(null);
  const [bookmarkItems, setBookmarkItems] = useState<SavedBookmarkItem[]>(bookmarks);
  const [expandedBookmarkId, setExpandedBookmarkId] = useState<string | null>(null);

  const handleRemoveBookmark = async (questionId: string) => {
    const res = await fetch(`/api/user/bookmarks?questionId=${encodeURIComponent(questionId)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setBookmarkItems((prev) => prev.filter((item) => item.questionId !== questionId));
    }
  };

  const activeSession = sessions.find((s) => s.status === 'IN_PROGRESS');

  const filteredSessions = sessions.filter((s) => {
    if (filter === 'ALL') return true;
    return s.status === filter;
  });

  const initials = user.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : 'BS';

  const formatExamType = (type: string) => {
    switch (type) {
      case 'SKD_CPNS':
        return 'SKD CPNS';
      case 'LPDP_TBS':
        return 'LPDP TBS';
      case 'MATH_OLYMPIAD':
        return 'OLIMPIADE';
      case 'UTBK_SNBT':
        return 'UTBK-SNBT';
      default:
        return type.replace(/_/g, ' ');
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const normalizedRhythm =
    rhythmDays.length === 14
      ? rhythmDays
      : Array.from({ length: 14 }, (_, idx) => rhythmDays[idx] ?? 0);
  const recentTotal = normalizedRhythm.reduce((acc, n) => acc + n, 0);

  return (
    <div className="min-h-screen bg-[var(--paper,#f3efe3)] text-[var(--ink,#191713)] flex flex-col selection:bg-[#c4402a] selection:text-white">
      {/* Editorial Navbar */}
      <UserNav activeTab="dashboard" />

      {/* Page Header (Breadcrumb & Title) */}
      <div className="border-b border-[#d2c8b2] bg-[#f3efe3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7a7365] mb-2 flex items-center gap-1.5">
                <Link href="/" className="hover:text-[#191713]">Beranda</Link>
                <span>/</span>
                <span className="text-[#191713] font-semibold">Rapor</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#191713]">
                Rapor &amp; <em className="text-[#c4402a] font-normal not-italic">riwayat.</em>
              </h1>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#4b463d] max-w-md leading-relaxed">
              Satu tempat untuk melihat performa, status passing grade, dan materi yang paling sering menjatuhkanmu.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 flex-1">
        {/* Profile Strip */}
        <div className="editorial-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name || 'Peserta'}
                className="w-12 h-12 object-cover border border-line-strong"
              />
            ) : (
              <div className="w-12 h-12 bg-ink text-paper flex items-center justify-center font-mono font-bold text-base border border-ink">
                {initials}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="font-sans text-xs text-green-stamp font-semibold">
                  ● Peserta Aktif
                </span>
              </div>
              <div className="font-serif text-lg sm:text-xl font-bold text-ink">
                {user.name || 'Peserta Mandiri'}
              </div>
              <div className="font-mono text-xs text-ink-3 mt-0.5">
                {user.email || 'Mode Tamu Lokal'} · Terdaftar di BedahSoal CBT
              </div>
            </div>
          </div>

          <div>
            <Link
              href="/katalog"
              className="inline-flex items-center justify-center gap-2 h-10 px-5 border border-ink bg-ink text-paper font-sans text-xs font-semibold hover:bg-red-stamp hover:border-red-stamp transition-colors shadow-paper cursor-pointer"
            >
              <span>Ujian Baru</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        {/* Active Session Quick-Resume Banner */}
        {activeSession && (
          <div className="border border-[#191713] bg-[#eae3d2] p-4 sm:p-5 shadow-paper flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-9 h-9 bg-[#c4402a] text-[#f3efe3] flex items-center justify-center shrink-0 border border-[#191713] font-mono font-bold text-sm">
                !
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#c4402a] font-bold">
                    Sesi Berjalan
                  </span>
                  <span className="font-mono text-[9px] text-[#7a7365]">· Terhenti</span>
                </div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-[#191713]">
                  {activeSession.tryout.title}
                </h4>
                <p className="font-mono text-[10px] text-[#4b463d]">
                  {formatExamType(activeSession.tryout.examType)} · {activeSession.tryout.totalQuestions} Butir Soal · Dimulai {formatDate(activeSession.startedAt)}
                </p>
              </div>
            </div>
            <Link
              href={`/exam/${activeSession.id}`}
              className="inline-flex items-center justify-center gap-2 h-10 px-5 border border-[#191713] bg-[#c4402a] text-[#f3efe3] font-mono text-xs font-semibold tracking-wider uppercase hover:bg-[#9c2f1e] hover:border-[#9c2f1e] transition-all shadow-[2px_2px_0px_#191713] hover:translate-x-[-1px] hover:translate-y-[-1px] shrink-0"
            >
              <span>Lanjut Mengerjakan</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        )}

        {/* 4-Stat Grid (Ringkasan Performa) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Ringkasan performa">
          <div className="editorial-card p-5 flex flex-col justify-between">
            <div className="font-sans text-xs font-medium text-ink-3">
              Total Sesi
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-ink my-2 tabular-nums">
              {stats.total}
            </div>
            <div className="font-sans text-xs text-ink-3">
              Sesi tryout terdaftar
            </div>
          </div>

          <div className="editorial-card p-5 flex flex-col justify-between">
            <div className="font-sans text-xs font-medium text-ink-3">
              Selesai
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-green-stamp my-2 tabular-nums">
              {stats.completed}
            </div>
            <div className="font-sans text-xs text-green-stamp font-semibold tabular-nums">
              {stats.passed} lulus passing grade
            </div>
          </div>

          <div className="editorial-card p-5 flex flex-col justify-between">
            <div className="font-sans text-xs font-medium text-ink-3">
              Skor Tertinggi
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-red-stamp my-2 tabular-nums">
              {stats.highestScore || 0}
            </div>
            <div className="font-sans text-xs text-ink-3">
              Poin terbaik yang dicapai
            </div>
          </div>

          <div className="editorial-card p-5 flex flex-col justify-between">
            <div className="font-sans text-xs font-medium text-ink-3">
              Rata-rata Skor
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-ink my-2 tabular-nums">
              {stats.averageScore || 0}
            </div>
            <div className="font-sans text-xs text-ink-3">
              Rerata akumulasi poin
            </div>
          </div>
        </div>

        {/* 2-Column Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (8 cols): Riwayat Tryout Table */}
          <div className="lg:col-span-8 editorial-card">
            {/* Panel Head */}
            <div className="p-5 sm:p-6 border-b border-[#d2c8b2] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#f3efe3]">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#191713]">
                  Riwayat Tryout
                </h2>
                <p className="font-mono text-[10px] text-[#7a7365] uppercase tracking-wider mt-0.5">
                  {filteredSessions.length} sesi tercatat di sistem
                </p>
              </div>

              {/* Segmented Filter Tab */}
              <div className="inline-flex border border-[#191713] bg-[#eae3d2] p-0.5 font-mono text-[10.5px] uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setFilter('ALL')}
                  className={`px-3 py-1.5 transition cursor-pointer font-semibold ${
                    filter === 'ALL'
                      ? 'bg-[#191713] text-[#f3efe3]'
                      : 'text-[#4b463d] hover:text-[#191713]'
                  }`}
                >
                  Semua ({sessions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('COMPLETED')}
                  className={`px-3 py-1.5 transition cursor-pointer font-semibold ${
                    filter === 'COMPLETED'
                      ? 'bg-[#191713] text-[#f3efe3]'
                      : 'text-[#4b463d] hover:text-[#191713]'
                  }`}
                >
                  Selesai ({stats.completed})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('IN_PROGRESS')}
                  className={`px-3 py-1.5 transition cursor-pointer font-semibold ${
                    filter === 'IN_PROGRESS'
                      ? 'bg-[#191713] text-[#f3efe3]'
                      : 'text-[#4b463d] hover:text-[#191713]'
                  }`}
                >
                  Berjalan ({sessions.length - stats.completed})
                </button>
              </div>
            </div>

            {/* Table Head */}
            <div className="grid grid-cols-12 gap-2 px-5 py-3 border-b border-[#d2c8b2] bg-[#eae3d2] font-mono text-[9px] uppercase tracking-[0.14em] text-[#7a7365] font-semibold">
              <span className="col-span-6 sm:col-span-5">Tryout &amp; Tanggal</span>
              <span className="col-span-3 sm:col-span-3 text-center sm:text-left">Status</span>
              <span className="col-span-3 sm:col-span-2 text-right">Skor</span>
              <span className="hidden sm:block sm:col-span-2 text-right">Aksi</span>
            </div>

            {/* Table Rows */}
            {filteredSessions.length > 0 ? (
              <div className="divide-y divide-[#d2c8b2]">
                {filteredSessions.map((session) => {
                  const isCompleted = session.status === 'COMPLETED';
                  const isLocked =
                    isCompleted && (session.hasFeedback === false || session.totalScore === null);
                  const examTypeLabel = formatExamType(session.tryout.examType);

                  return (
                    <div
                      key={session.id}
                      className="grid grid-cols-12 gap-2 items-center px-5 py-4 hover:bg-[#f3efe3] transition"
                    >
                      {/* Left: Title & Meta */}
                      <div className="col-span-6 sm:col-span-5 pr-2">
                        <h3 className="font-serif text-sm sm:text-base font-bold text-[#191713] line-clamp-1">
                          {session.tryout.title}
                        </h3>
                        <div className="font-mono text-[9.5px] text-[#7a7365] mt-1 flex flex-wrap items-center gap-2">
                          <span className="border border-[#b9ac91] px-1.5 py-0.5 bg-[#f3efe3] uppercase">
                            {examTypeLabel}
                          </span>
                          <span>{formatDate(session.startedAt)}</span>
                          <span>&bull;</span>
                          <span>{session.tryout.totalQuestions} Butir</span>
                        </div>
                      </div>

                      {/* Status */}
                      <div className="col-span-3 sm:col-span-3 flex justify-center sm:justify-start">
                        {isCompleted ? (
                          isLocked ? (
                            <StampBadge label="BUTUH FEEDBACK" variant="amber" rotate={0} />
                          ) : session.isPassed ? (
                            <StampBadge label="LULUS PG" variant="green" rotate={-1} />
                          ) : (
                            <StampBadge label="BELUM LULUS" variant="red" rotate={1} />
                          )
                        ) : (
                          <StampBadge label="BERJALAN" variant="amber" rotate={0} />
                        )}
                      </div>

                      {/* Score */}
                      <div className="col-span-3 sm:col-span-2 text-right">
                        {isCompleted ? (
                          isLocked ? (
                            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#b67a18]">
                              Terkunci
                            </span>
                          ) : (
                            <div>
                              <span className="font-mono font-bold text-base sm:text-lg text-[#191713]">
                                {session.totalScore}
                              </span>
                              <span className="font-mono text-[9px] text-[#7a7365] block uppercase">
                                Poin
                              </span>
                            </div>
                          )
                        ) : (
                          <span className="font-mono text-xs text-[#7a7365]">—</span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="col-span-12 sm:col-span-2 flex items-center justify-end gap-2 mt-3 sm:mt-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#d2c8b2]">
                        {isCompleted && !isLocked && (
                          <button
                            type="button"
                            onClick={() =>
                              setLeaderboardTarget({
                                tryoutId: session.tryout.id,
                                title: session.tryout.title,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#191713] bg-[#fbf8f0] hover:bg-[#eae3d2] text-[#191713] font-mono text-[10px] font-semibold uppercase tracking-wider transition cursor-pointer"
                            title="Peringkat Nasional"
                          >
                            <Trophy className="w-3 h-3 text-[#b67a18]" />
                            <span className="hidden xl:inline">Ranking</span>
                          </button>
                        )}

                        {isCompleted ? (
                          isLocked ? (
                            <Link
                              href={`/exam/${session.id}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#191713] bg-[#b67a18] text-[#f3efe3] font-mono text-[10px] font-semibold uppercase tracking-wider hover:bg-[#191713] transition"
                            >
                              <span>Isi Feedback</span>
                              <span aria-hidden="true">&rarr;</span>
                            </Link>
                          ) : (
                            <Link
                              href={`/exam/${session.id}`}
                              className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#191713] bg-[#191713] text-[#f3efe3] font-mono text-[10px] font-semibold uppercase tracking-wider hover:bg-[#c4402a] hover:border-[#c4402a] transition"
                            >
                              <span>Bahas</span>
                              <span aria-hidden="true">&rarr;</span>
                            </Link>
                          )
                        ) : (
                          <Link
                            href={`/exam/${session.id}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#191713] bg-[#c4402a] text-[#f3efe3] font-mono text-[10px] font-semibold uppercase tracking-wider hover:bg-[#9c2f1e] transition"
                          >
                            <span>Lanjut</span>
                            <span aria-hidden="true">&rarr;</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-10 text-center space-y-3">
                <div className="font-serif text-lg font-bold text-[#191713]">
                  Tidak ada sesi pada filter ini.
                </div>
                <p className="font-sans text-xs text-[#7a7365] max-w-sm mx-auto">
                  Pilih tab “Semua” untuk melihat seluruh riwayat atau mulai paket tryout baru.
                </p>
                <Link
                  href="/katalog"
                  className="inline-flex items-center gap-2 h-9 px-4 border border-[#191713] bg-[#191713] text-[#f3efe3] font-mono text-xs uppercase tracking-wider hover:bg-[#c4402a] transition"
                >
                  <span>Buka Katalog Ujian</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            )}
          </div>

          {/* Right Column (4 cols): Diagnostic Analytics & Rhythm */}
          <div className="lg:col-span-4 space-y-6">
            {/* Panel 1: Materi yang Perlu Dibedah (Peta Kebocoran Logika) */}
            <div className="editorial-card p-5 sm:p-6">
              <div className="border-b border-[#d2c8b2] pb-3 mb-4">
                <h3 className="font-serif text-lg font-bold text-[#191713]">
                  Materi yang perlu dibedah
                </h3>
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#7a7365] mt-0.5">
                  Peta kebocoran logika &amp; akurasi
                </p>
              </div>

              {diagnostics && diagnostics.length > 0 ? (
                <div className="space-y-4">
                  {diagnostics.slice(0, 6).map((item) => {
                    const barColor =
                      item.tier === 'critical'
                        ? 'bg-[#c4402a]'
                        : item.tier === 'moderate'
                        ? 'bg-[#b67a18]'
                        : 'bg-[#2f5a44]';
                    const textColor =
                      item.tier === 'critical'
                        ? 'text-[#c4402a]'
                        : item.tier === 'moderate'
                        ? 'text-[#b67a18]'
                        : 'text-[#2f5a44]';

                    return (
                      <div key={item.topicKey} className="space-y-1.5">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className="text-[#191713] font-medium truncate max-w-[200px]" title={item.label}>
                            {item.label}
                          </span>
                          <strong className={textColor}>
                            {item.percentage}%
                          </strong>
                        </div>
                        {/* Progress Bar Track */}
                        <div className="h-2 w-full bg-[#eae3d2] border border-[#d2c8b2] overflow-hidden">
                          <div
                            style={{ width: `${item.percentage}%` }}
                            className={`h-full transition-all duration-500 ${barColor}`}
                          />
                        </div>
                        <div className="flex items-center justify-between font-mono text-[9px] text-[#7a7365]">
                          <span>{item.scoreAwarded}/{item.maxScore} Poin ({item.totalQuestions} Soal)</span>
                          <span className={`uppercase font-semibold ${textColor}`}>
                            {item.tier === 'critical' ? 'Kritis' : item.tier === 'moderate' ? 'Moderat' : 'Kuasai'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-6 text-center space-y-2">
                  <p className="font-mono text-xs text-[#7a7365] leading-relaxed">
                    Belum ada data materi. Selesaikan 1 sesi tryout untuk mengaktifkan radar diagnostik kelemahan.
                  </p>
                  <Link
                    href="/katalog"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#c4402a] hover:underline uppercase"
                  >
                    <span>Mulai Ujian Sekarang</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              )}

              <div className="mt-5 pt-4 border-t border-[#d2c8b2] font-mono text-[9.5px] text-[#7a7365] leading-relaxed">
                Rekomendasi: Prioritaskan latihan kilat pada subtes berwarna merah sebelum jadwal tes resmi.
              </div>
            </div>

            {/* Panel 2: Ritme Belajar (14 Hari Terakhir) */}
            <div className="editorial-card p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#d2c8b2] pb-3 mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#191713]">
                    Ritme Belajar
                  </h3>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-[#7a7365] mt-0.5">
                    14 Hari Terakhir
                  </p>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#2f5a44] bg-[#2f5a44]/10 border border-[#2f5a44] px-2 py-0.5 font-bold">
                  {recentTotal >= 7 ? 'Konsisten' : recentTotal > 0 ? 'Aktif' : 'Mulai'}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[9px] text-[#7a7365] uppercase">
                  <span>Intensitas sesi</span>
                  <span>Hari ini</span>
                </div>
                {/* Heatmap Grid (14 cells) */}
                <div className="grid grid-cols-7 gap-1.5" aria-label="Aktivitas 14 hari">
                  {normalizedRhythm.map((count, i) => {
                    const level = Math.min(4, Math.max(0, count));
                    const colors = [
                      'bg-[#eae3d2]',
                      'bg-[#b9ac91]',
                      'bg-[#7a7365]',
                      'bg-[#4b463d]',
                      'bg-[#191713]',
                    ];
                    return (
                      <span
                        key={i}
                        className={`aspect-square border border-[#191713] ${colors[level]}`}
                        title={`Hari ke-${i + 1}: ${count > 0 ? `${count} sesi` : 'Istirahat'}`}
                      />
                    );
                  })}
                </div>
                <div className="font-mono text-[9.5px] text-[#7a7365] pt-1">
                  {recentTotal === 0
                    ? 'Belum ada aktivitas tryout dalam 14 hari terakhir'
                    : `${recentTotal} sesi dalam 14 hari terakhir`}
                </div>
              </div>
            </div>

            {/* Panel 3: Soal Tersimpan (Bookmarks) */}
            <div className="border border-line-strong bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-line pb-3 mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-red-stamp" aria-hidden="true" />
                    <span>Soal Tersimpan</span>
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3 mt-0.5">
                    {bookmarkItems.length} butir untuk diulang
                  </p>
                </div>
              </div>

              {bookmarkItems.length > 0 ? (
                <div className="divide-y divide-line">
                  {bookmarkItems.slice(0, 6).map((bm) => {
                    const isOpen = expandedBookmarkId === bm.id;
                    return (
                      <div key={bm.id} className="py-3 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setExpandedBookmarkId(isOpen ? null : bm.id)}
                            className="text-left flex-1 cursor-pointer group"
                          >
                            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-3">
                              {bm.category} · No. {bm.orderNumber}
                              {bm.subTopic ? ` · ${bm.subTopic}` : ''}
                            </div>
                            <p className="font-sans text-xs text-ink line-clamp-2 mt-0.5 group-hover:text-red-stamp transition">
                              {bm.text}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveBookmark(bm.questionId)}
                            aria-label="Hapus simpanan soal"
                            className="p-1 text-ink-3 hover:text-red-stamp cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {isOpen && bm.explanation && (
                          <div className="border border-line bg-paper p-3 text-xs leading-relaxed text-ink-2">
                            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-ink mb-1">
                              Pembahasan ({bm.tryoutTitle})
                            </span>
                            <MathRenderer content={bm.explanation} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="font-sans text-xs text-ink-3 leading-relaxed">
                  Belum ada soal tersimpan. Klik tombol <strong>Simpan</strong> di halaman pembahasan untuk menandai soal yang ingin diulang.
                </p>
              )}
            </div>

            {/* Panel 4: Target Berikutnya */}
            <div className="border border-[#191713] bg-[#191713] text-[#f3efe3] p-6 shadow-paper-lg space-y-3">
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#b9ac91]">
                Target Seleksi Nasional
              </div>
              <h3 className="font-serif text-2xl font-bold tracking-tight leading-tight">
                SKD CPNS 2026 <br />
                <em className="text-[#c4402a] not-italic font-normal">Fokus evaluasi logika.</em>
              </h3>
              <p className="font-sans text-xs text-[#d2c8b2] leading-relaxed">
                Bedah kembali soal-soal salah di pembahasan untuk menutup kebocoran poin.
              </p>
              <div className="pt-2">
                <Link
                  href="/katalog"
                  className="inline-flex items-center justify-center gap-2 h-10 px-5 border border-[#f3efe3] bg-[#f3efe3] text-[#191713] font-mono text-xs font-semibold tracking-wider uppercase hover:bg-[#c4402a] hover:text-[#f3efe3] hover:border-[#c4402a] transition-all cursor-pointer w-full"
                >
                  <span>Buka Meja Ujian</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal Papan Peringkat */}
      {leaderboardTarget && (
        <LeaderboardView
          tryoutId={leaderboardTarget.tryoutId}
          tryoutTitle={leaderboardTarget.title}
          isOpen={Boolean(leaderboardTarget)}
          onClose={() => setLeaderboardTarget(null)}
        />
      )}
    </div>
  );
}

export default DashboardClient;
