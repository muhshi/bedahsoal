import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST as postFeedbackHandler } from '@/app/api/sessions/[sessionId]/feedback/route';
import { GET as getSessionHandler } from '@/app/api/sessions/[sessionId]/route';
import { POST as submitHandler } from '@/app/api/sessions/[sessionId]/submit/route';
import { db } from '@/lib/db';
import { auth } from '@/auth';

vi.mock('@/auth', () => ({ auth: vi.fn() }));
vi.mock('@/lib/db', () => ({
  db: {
    examSession: { findUnique: vi.fn(), update: vi.fn() },
    examFeedback: { upsert: vi.fn(), findFirst: vi.fn() },
    examAnswer: { upsert: vi.fn() },
    $transaction: vi.fn(async (cb: any) => cb(db)),
  },
}));

describe('Mandatory Feedback Gate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(auth).mockResolvedValue({ user: { id: 'user-1' } } as any);
  });

  it('POST /submit redacts totalScore, subtestScores, and isPassed when feedback is absent', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-1',
      userId: 'user-1',
      status: 'IN_PROGRESS',
      deadline: new Date(Date.now() + 60_000),
      feedback: null,
      answers: [],
      tryout: {
        examType: 'SKD_CPNS',
        passingGradeProfile: { minTWK: 65, minTIU: 80, minTKP: 166 },
        questions: [],
      },
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/sess-1/submit', {
      method: 'POST',
      body: JSON.stringify({ answers: {} }),
    });
    const res = await submitHandler(req, { params: Promise.resolve({ sessionId: 'sess-1' }) });
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.requiresFeedback).toBe(true);
    expect(body.totalScore).toBeUndefined();
    expect(body.subtestScores).toBeUndefined();
    expect(body.isPassed).toBeUndefined();
  });

  it('POST /submit idempotent branch redacts scores when COMPLETED session has no feedback', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done-no-fb',
      userId: 'user-1',
      status: 'COMPLETED',
      totalScore: 410,
      subtestScores: { TWK: 110, TIU: 130, TKP: 170 },
      isPassed: true,
      submittedAt: new Date('2026-12-14T10:00:00Z'),
      feedback: null,
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/sess-done-no-fb/submit', {
      method: 'POST',
      body: JSON.stringify({ answers: {} }),
    });
    const res = await submitHandler(req, {
      params: Promise.resolve({ sessionId: 'sess-done-no-fb' }),
    });
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.requiresFeedback).toBe(true);
    expect(body.totalScore).toBeUndefined();
    expect(body.subtestScores).toBeUndefined();
    expect(body.isPassed).toBeUndefined();
  });

  it('GET /api/sessions/[sessionId] redacts completed session scores when feedback is missing', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done',
      userId: 'user-1',
      tryoutId: 'tryout-1',
      status: 'COMPLETED',
      totalScore: 410,
      subtestScores: { TWK: 110, TIU: 130, TKP: 170 },
      isPassed: true,
      feedback: null,
      tryout: { title: 'SKD 2026', questions: [] },
      answers: [],
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/sess-done');
    const res = await getSessionHandler(req, { params: Promise.resolve({ sessionId: 'sess-done' }) });
    const body = await res.json();

    expect(res.status).toBe(403);
    expect(body.isCompleted).toBe(true);
    expect(body.requiresFeedback).toBe(true);
    expect(body.totalScore).toBeUndefined();
    expect(body.subtestScores).toBeUndefined();
    expect(body.isPassed).toBeUndefined();
  });

  it('GET /api/sessions/[sessionId] returns scores for completed session when feedback exists', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done-fb',
      userId: 'user-1',
      tryoutId: 'tryout-1',
      status: 'COMPLETED',
      totalScore: 410,
      subtestScores: { TWK: 110, TIU: 130, TKP: 170 },
      isPassed: true,
      feedback: { id: 'fb-1' },
      tryout: { title: 'SKD 2026', questions: [] },
      answers: [],
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/sess-done-fb');
    const res = await getSessionHandler(req, {
      params: Promise.resolve({ sessionId: 'sess-done-fb' }),
    });
    const body = await res.json();

    expect(res.status).toBe(403);
    expect(body.isCompleted).toBe(true);
    expect(body.requiresFeedback).toBe(false);
    expect(body.totalScore).toBe(410);
    expect(body.subtestScores).toEqual({ TWK: 110, TIU: 130, TKP: 170 });
    expect(body.isPassed).toBe(true);
  });

  it('POST /feedback validates ratings and suggestion, saves feedback, and unlocks scores', async () => {
    vi.mocked(db.examFeedback.upsert).mockResolvedValueOnce({ id: 'fb-1' } as any);

    const badReq = new NextRequest('http://localhost:3000/api/sessions/sess-done/feedback', {
      method: 'POST',
      body: JSON.stringify({ uiFlowRating: 5, difficultyRating: 4, suggestion: 'ok' }),
    });
    const badRes = await postFeedbackHandler(badReq, {
      params: Promise.resolve({ sessionId: 'sess-done' }),
    });
    expect(badRes.status).toBe(400);

    const tooLongReq = new NextRequest('http://localhost:3000/api/sessions/sess-done/feedback', {
      method: 'POST',
      body: JSON.stringify({
        uiFlowRating: 5,
        difficultyRating: 4,
        suggestion: 'a'.repeat(2001),
      }),
    });
    const tooLongRes = await postFeedbackHandler(tooLongReq, {
      params: Promise.resolve({ sessionId: 'sess-done' }),
    });
    expect(tooLongRes.status).toBe(400);

    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done',
      userId: 'user-1',
      status: 'COMPLETED',
      totalScore: 410,
      subtestScores: { TWK: 110, TIU: 130, TKP: 170 },
      isPassed: true,
      submittedAt: new Date('2026-12-14T10:00:00Z'),
    } as any);

    const okReq = new NextRequest('http://localhost:3000/api/sessions/sess-done/feedback', {
      method: 'POST',
      body: JSON.stringify({
        uiFlowRating: 5,
        difficultyRating: 4,
        suggestion: 'Tampilan nyaman, soal figural cukup menantang.',
      }),
    });
    const okRes = await postFeedbackHandler(okReq, {
      params: Promise.resolve({ sessionId: 'sess-done' }),
    });
    const okBody = await okRes.json();

    expect(okRes.status).toBe(200);
    expect(okBody.success).toBe(true);
    expect(okBody.requiresFeedback).toBe(false);
    expect(okBody.totalScore).toBe(410);
    expect(okBody.subtestScores).toEqual({ TWK: 110, TIU: 130, TKP: 170 });
    expect(okBody.isPassed).toBe(true);
  });

  it('POST /feedback rejects unauthenticated, other-user, and non-COMPLETED sessions', async () => {
    // 401 unauthenticated
    vi.mocked(auth).mockResolvedValueOnce(null as any);
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done',
      userId: 'user-1',
      status: 'COMPLETED',
    } as any);
    const unauthReq = new NextRequest('http://localhost:3000/api/sessions/sess-done/feedback', {
      method: 'POST',
      body: JSON.stringify({
        uiFlowRating: 5,
        difficultyRating: 3,
        suggestion: 'Sangat membantu latihan SKD CPNS.',
      }),
    });
    const unauthRes = await postFeedbackHandler(unauthReq, {
      params: Promise.resolve({ sessionId: 'sess-done' }),
    });
    expect(unauthRes.status).toBe(401);

    // 403 wrong owner
    vi.mocked(auth).mockResolvedValueOnce({ user: { id: 'other-user' } } as any);
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done',
      userId: 'user-1',
      status: 'COMPLETED',
    } as any);
    const wrongOwnerReq = new NextRequest('http://localhost:3000/api/sessions/sess-done/feedback', {
      method: 'POST',
      body: JSON.stringify({
        uiFlowRating: 5,
        difficultyRating: 3,
        suggestion: 'Sangat membantu latihan SKD CPNS.',
      }),
    });
    const wrongOwnerRes = await postFeedbackHandler(wrongOwnerReq, {
      params: Promise.resolve({ sessionId: 'sess-done' }),
    });
    expect(wrongOwnerRes.status).toBe(403);

    // 403 not completed
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-active',
      userId: 'user-1',
      status: 'IN_PROGRESS',
    } as any);
    const inProgressReq = new NextRequest('http://localhost:3000/api/sessions/sess-active/feedback', {
      method: 'POST',
      body: JSON.stringify({
        uiFlowRating: 5,
        difficultyRating: 3,
        suggestion: 'Sangat membantu latihan SKD CPNS.',
      }),
    });
    const inProgressRes = await postFeedbackHandler(inProgressReq, {
      params: Promise.resolve({ sessionId: 'sess-active' }),
    });
    expect(inProgressRes.status).toBe(403);
  });

  it('POST /feedback allows omitting uiFlowRating and suggestion when user already rated UI previously', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-repeat',
      userId: 'user-1',
      status: 'COMPLETED',
      totalScore: 420,
      subtestScores: { TWK: 120, TIU: 130, TKP: 170 },
      isPassed: true,
      submittedAt: new Date('2026-12-17T10:00:00Z'),
    } as any);
    vi.mocked(db.examFeedback.findFirst).mockResolvedValueOnce({ id: 'prior-fb' } as any);
    vi.mocked(db.examFeedback.upsert).mockResolvedValueOnce({ id: 'fb-repeat' } as any);

    const repeatReq = new NextRequest('http://localhost:3000/api/sessions/sess-repeat/feedback', {
      method: 'POST',
      body: JSON.stringify({ difficultyRating: 4, suggestion: '' }),
    });
    const res = await postFeedbackHandler(repeatReq, {
      params: Promise.resolve({ sessionId: 'sess-repeat' }),
    });
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.totalScore).toBe(420);
    expect(db.examFeedback.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        create: expect.objectContaining({
          uiFlowRating: null,
          difficultyRating: 4,
          suggestion: '',
        }),
      })
    );
  });
});
