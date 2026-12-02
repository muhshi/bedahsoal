'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import { UserNav } from '@/components/auth/UserNav';
import { LoginModal } from '@/components/auth/LoginModal';
import { StampBadge } from '@/components/ui/StampBadge';

export function DashboardAuthGate() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <UserNav activeTab="dashboard" />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg border border-ink bg-white p-7 sm:p-9 shadow-paper-lg">
          <div className="flex items-start justify-between gap-4 border-b border-line-strong pb-5">
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-red-stamp">
                Arsip 00 / Akses Rapor
              </p>
              <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink">
                Masuk untuk melihat rapor.
              </h1>
            </div>
            <StampBadge label="TERKUNCI" variant="red" rotate={-4} />
          </div>

          <p className="mt-5 font-sans text-sm leading-relaxed text-ink-2">
            Riwayat pengerjaan tryout, pembahasan soal, dan analisis kelemahan kisi-kisi disimpan secara privat per akun. Masuk terlebih dahulu untuk mengakses arsip ujian Anda.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setIsLoginOpen(true)}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-ink bg-ink px-5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-paper shadow-paper hover:bg-red-stamp transition cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Masuk ke Akun</span>
            </button>
            <Link
              href="/katalog"
              className="inline-flex min-h-11 items-center justify-center border border-line-strong bg-paper px-5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink hover:bg-subtle-paper transition"
            >
              Lihat Katalog
            </Link>
          </div>
        </div>
      </main>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        redirectTo="/dashboard"
      />
    </div>
  );
}

export default DashboardAuthGate;
