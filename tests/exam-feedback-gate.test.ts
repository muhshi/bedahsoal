import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ExamFeedbackGate,
  validateExamFeedback,
  submitExamFeedback,
} from '@/components/exam/ExamFeedbackGate';

describe('ExamFeedbackGate UI', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders rating inputs for UI/flow, question difficulty, suggestion box, and editorial tokens', () => {
    const html = renderToStaticMarkup(
      React.createElement(ExamFeedbackGate, {
        sessionId: 'sess-1',
        tryoutTitle: 'SKD CPNS 2026 Paket 4',
        onFeedbackSubmitted: vi.fn(),
      })
    );

    expect(html).toContain('Tampilan');
    expect(html).toContain('Kesulitan Soal');
    expect(html).toContain('Saran');
    expect(html).toContain('Buka Hasil &amp; Nilai');
    expect(html).toContain('TERKUNCI');
    expect(html).toContain('SKD CPNS 2026 Paket 4');
    expect(html).toContain('bg-paper');
    expect(html).toContain('text-ink');
    expect(html).toContain('border-ink');
    expect(html).toContain('border-line-strong');
    expect(html).toContain('bg-paper-2');
    expect(html).toContain('shadow-paper-lg');
    expect(html).not.toContain('dark:');
    expect(html).not.toMatch(/rounded-(xl|2xl|3xl)/);
    expect(html).not.toContain('bg-gradient');
    expect(html).not.toMatch(/shadow-(lg|xl)/);
  });

  it('validates UI/flow rating, difficulty rating, and minimum 10-character suggestion', () => {
    expect(validateExamFeedback(0, 3, 'Saran sudah cukup panjang')).toContain('tampilan');
    expect(validateExamFeedback(4, 0, 'Saran sudah cukup panjang')).toContain('kesulitan');
    expect(validateExamFeedback(4, 3, '   pendek  ')).toContain('minimal 10 karakter');
    expect(validateExamFeedback(5, 4, 'Navigasi jelas dan soal HOTS')).toBeNull();
  });

  it('posts feedback to /api/sessions/[sessionId]/feedback and returns unlocked result', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        totalScore: 425,
        subtestScores: { TWK: 115, TIU: 135, TKP: 175 },
        isPassed: true,
        submittedAt: '2026-12-16T10:00:00.000Z',
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const unlocked = await submitExamFeedback('sess-42', {
      uiFlowRating: 5,
      difficultyRating: 4,
      suggestion: '  Tampilan sangat rapi dan timer akurat.  ',
    });

    expect(fetchMock).toHaveBeenCalledWith('/api/sessions/sess-42/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        uiFlowRating: 5,
        difficultyRating: 4,
        suggestion: 'Tampilan sangat rapi dan timer akurat.',
      }),
    });
    expect(unlocked).toEqual({
      totalScore: 425,
      subtestScores: { TWK: 115, TIU: 135, TKP: 175 },
      isPassed: true,
      submittedAt: '2026-12-16T10:00:00.000Z',
    });
  });

  it('hides UI/flow rating and makes suggestion optional when user already rated UI previously', () => {
    const html = renderToStaticMarkup(
      React.createElement(ExamFeedbackGate, {
        sessionId: 'sess-2',
        tryoutTitle: 'SKD CPNS 2026 Paket 2',
        hasRatedUiFlow: true,
        onFeedbackSubmitted: vi.fn(),
      })
    );

    expect(html).not.toContain('Bagaimana Tampilan &amp; Alur Pengerjaan Aplikasi?');
    expect(html).toContain('Tingkat Kesulitan Soal Paket Ini');
    expect(html).toContain('Opsional');

    expect(validateExamFeedback(null, 0, '', true)).toContain('kesulitan');
    expect(validateExamFeedback(null, 4, '', true)).toBeNull();
  });

  it('surfaces server error messages cleanly when feedback submission fails', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: 'Sesi ujian tidak ditemukan' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(
      submitExamFeedback('sess-missing', {
        uiFlowRating: 4,
        difficultyRating: 3,
        suggestion: 'Saran perbaikan yang cukup panjang.',
      })
    ).rejects.toThrow('Sesi ujian tidak ditemukan');
  });
});
