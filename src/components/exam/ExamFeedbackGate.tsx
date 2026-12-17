'use client';

import React, { useState } from 'react';
import { Loader2, Lock, Send } from 'lucide-react';
import { StampBadge } from '@/components/ui/StampBadge';

export interface UnlockedExamResult {
  totalScore: number;
  subtestScores?: Record<string, number>;
  isPassed?: boolean;
  submittedAt?: string;
}

export interface ExamFeedbackInput {
  uiFlowRating?: number | null;
  difficultyRating: number;
  suggestion: string;
}

interface ExamFeedbackGateProps {
  sessionId: string;
  tryoutTitle?: string;
  hasRatedUiFlow?: boolean;
  onFeedbackSubmitted: (result: UnlockedExamResult) => void;
}

const UI_FLOW_LABELS = [
  { value: 1, label: '1 · Membingungkan' },
  { value: 2, label: '2 · Kurang Nyaman' },
  { value: 3, label: '3 · Cukup Baik' },
  { value: 4, label: '4 · Nyaman' },
  { value: 5, label: '5 · Sangat Baik' },
];

const DIFFICULTY_LABELS = [
  { value: 1, label: '1 · Terlalu Mudah' },
  { value: 2, label: '2 · Mudah' },
  { value: 3, label: '3 · Pas Standar BKN' },
  { value: 4, label: '4 · Sulit (HOTS)' },
  { value: 5, label: '5 · Terlalu Sulit' },
];

export function validateExamFeedback(
  uiFlowRating: number | null | undefined,
  difficultyRating: number,
  suggestion: string,
  hasRatedUiFlow = false
): string | null {
  if (!hasRatedUiFlow) {
    if (
      typeof uiFlowRating !== 'number' ||
      !Number.isInteger(uiFlowRating) ||
      uiFlowRating < 1 ||
      uiFlowRating > 5
    ) {
      return 'Pilih penilaian tampilan & alur aplikasi terlebih dahulu (1–5).';
    }
  }
  if (!Number.isInteger(difficultyRating) || difficultyRating < 1 || difficultyRating > 5) {
    return 'Pilih penilaian tingkat kesulitan soal terlebih dahulu (1–5).';
  }
  if (!hasRatedUiFlow && suggestion.trim().length < 10) {
    return 'Mohon isi saran/masukan minimal 10 karakter agar kami bisa memperbaiki platform.';
  }
  return null;
}

export async function submitExamFeedback(
  sessionId: string,
  input: ExamFeedbackInput
): Promise<UnlockedExamResult> {
  const payload: Record<string, unknown> = {
    ...(typeof input.uiFlowRating === 'number' && input.uiFlowRating >= 1
      ? { uiFlowRating: input.uiFlowRating }
      : {}),
    difficultyRating: input.difficultyRating,
    suggestion: input.suggestion.trim(),
  };

  const res = await fetch(`/api/sessions/${sessionId}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let data: Record<string, unknown> = {};
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    data = {};
  }

  if (!res.ok) {
    const message =
      typeof data.error === 'string' && data.error.trim().length > 0
        ? data.error
        : 'Gagal mengirim feedback';
    throw new Error(message);
  }

  return {
    totalScore: typeof data.totalScore === 'number' ? data.totalScore : 0,
    subtestScores:
      data.subtestScores && typeof data.subtestScores === 'object'
        ? (data.subtestScores as Record<string, number>)
        : undefined,
    isPassed: typeof data.isPassed === 'boolean' ? data.isPassed : undefined,
    submittedAt: typeof data.submittedAt === 'string' ? data.submittedAt : undefined,
  };
}

export function ExamFeedbackGate({
  sessionId,
  tryoutTitle,
  hasRatedUiFlow = false,
  onFeedbackSubmitted,
}: ExamFeedbackGateProps) {
  const [uiFlowRating, setUiFlowRating] = useState<number>(0);
  const [difficultyRating, setDifficultyRating] = useState<number>(0);
  const [suggestion, setSuggestion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validationError = validateExamFeedback(
      hasRatedUiFlow ? null : uiFlowRating,
      difficultyRating,
      suggestion,
      hasRatedUiFlow
    );
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);
      const unlockedResult = await submitExamFeedback(sessionId, {
        uiFlowRating: hasRatedUiFlow ? null : uiFlowRating,
        difficultyRating,
        suggestion,
      });
      onFeedbackSubmitted(unlockedResult);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim feedback');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen justify-center bg-paper px-4 py-8 sm:py-12">
      <div className="h-fit w-full max-w-2xl border border-ink bg-white p-6 shadow-paper-lg sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line-strong pb-6">
          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-red-stamp">
              Langkah Terakhir · Buka Hasil Ujian
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Jawaban Tersimpan!
            </h2>
            <p className="mt-2 font-sans text-xs leading-relaxed text-ink-2 sm:text-sm">
              {tryoutTitle ? `${tryoutTitle} sudah selesai dinilai server. ` : ''}
              Bantu kami berkembang selama masa uji coba gratis: isi feedback singkat di bawah ini untuk membuka{' '}
              <strong className="text-ink">skor akhir, status passing grade, dan pembahasan lengkap</strong>.
            </p>
          </div>
          <StampBadge label="TERKUNCI" variant="amber" rotate={-3} />
        </div>

        <div className="mt-5 flex items-center gap-2.5 border border-line bg-paper-2 px-4 py-3 font-mono text-[10.5px] text-ink-2">
          <Lock className="h-4 w-4 shrink-0 text-red-stamp" aria-hidden="true" />
          <span>Hasil ujian akan tetap terkunci sampai feedback sesi ini dikirimkan.</span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {hasRatedUiFlow ? (
            <div className="border border-green-stamp/40 bg-green-stamp/5 px-4 py-3 font-sans text-xs text-green-stamp">
              Penilaian tampilan &amp; alur aplikasi sudah tercatat sebelumnya. Kali ini cukup beri nilai singkat untuk kualitas soal paket ini.
            </div>
          ) : (
            /* 1. Tampilan & Flow Aplikasi (hanya ditanyakan sekali per user) */
            <fieldset className="space-y-2.5">
              <legend className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                1. Bagaimana Tampilan &amp; Alur Pengerjaan Aplikasi?
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                {UI_FLOW_LABELS.map((item) => {
                  const active = uiFlowRating === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setUiFlowRating(item.value)}
                      aria-pressed={active}
                      className={`cursor-pointer border px-2.5 py-2.5 text-left font-mono text-[10.5px] font-semibold transition sm:text-center ${
                        active
                          ? 'border-ink bg-ink text-paper shadow-[2px_2px_0px_#c4402a]'
                          : 'border-line-strong bg-paper text-ink-2 hover:border-ink hover:bg-paper-2'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* 2. Kesulitan Soal */}
          <fieldset className="space-y-2.5">
            <legend className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
              {hasRatedUiFlow
                ? '1. Bagaimana Tingkat Kesulitan Soal Paket Ini Dibanding Ekspektasi CPNS?'
                : '2. Bagaimana Tingkat Kesulitan Soal Dibanding Ekspektasi CPNS?'}
            </legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
              {DIFFICULTY_LABELS.map((item) => {
                const active = difficultyRating === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setDifficultyRating(item.value)}
                    aria-pressed={active}
                    className={`cursor-pointer border px-2.5 py-2.5 text-left font-mono text-[10.5px] font-semibold transition sm:text-center ${
                      active
                        ? 'border-ink bg-ink text-paper shadow-[2px_2px_0px_#c4402a]'
                        : 'border-line-strong bg-paper text-ink-2 hover:border-ink hover:bg-paper-2'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Saran & Masukan */}
          <div className="space-y-2">
            <label
              htmlFor="feedback-suggestion"
              className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink"
            >
              {hasRatedUiFlow
                ? '2. Catatan Khusus Soal Paket Ini (Opsional)'
                : '3. Saran Perbaikan (Tampilan, Alur, Bug, atau Kualitas Soal)'}
            </label>
            <textarea
              id="feedback-suggestion"
              rows={hasRatedUiFlow ? 3 : 4}
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              placeholder={
                hasRatedUiFlow
                  ? 'Opsional: tulis jika ada nomor soal terasa ambigu, terlalu mudah/sulit, atau ada saran pembahasan...'
                  : 'Contoh: Navigasi soal nyaman di HP, tapi soal TIU nomor tertentu terasa kurang jelas gambarnya / waktu terlalu mepet...'
              }
              className="w-full border border-line-strong bg-paper p-3.5 font-sans text-xs text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15 sm:text-sm"
            />
            <div className="flex justify-between font-mono text-[10px] text-ink-3">
              <span>{hasRatedUiFlow ? 'Opsional — boleh langsung buka hasil' : 'Minimal 10 karakter'}</span>
              <span>{suggestion.trim().length} karakter</span>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="border border-red-stamp bg-red-stamp/10 p-3 font-mono text-[10.5px] text-red-stamp"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 border border-ink bg-ink px-6 font-mono text-xs font-bold uppercase tracking-[0.12em] text-paper shadow-paper transition hover:border-red-stamp hover:bg-red-stamp disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Kirim Feedback &amp; Buka Hasil &amp; Nilai</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default ExamFeedbackGate;
