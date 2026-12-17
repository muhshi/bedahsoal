import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST as checkAnswerHandler } from '@/app/api/sessions/[sessionId]/check-answer/route';
import { db } from '@/lib/db';
import { auth } from '@/auth';

vi.mock('@/auth', () => ({ auth: vi.fn() }));
vi.mock('@/lib/db', () => ({
  db: {
    examSession: { findUnique: vi.fn() },
    question: { findFirst: vi.fn() },
    examAnswer: { upsert: vi.fn() },
  },
}));

describe('Mode Latihan API: POST /api/sessions/[sessionId]/check-answer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(auth).mockResolvedValue({ user: { id: 'user-1' } } as any);
  });

  it('returns 401 when unauthenticated', async () => {
    vi.mocked(auth).mockResolvedValueOnce(null as any);
    const req = new NextRequest('http://localhost:3000/api/sessions/s1/check-answer', {
      method: 'POST',
      body: JSON.stringify({ questionId: 'q1', selectedOptionId: 'opt-a' }),
    });
    const res = await checkAnswerHandler(req, { params: Promise.resolve({ sessionId: 's1' }) });
    expect(res.status).toBe(401);
  });

  it('blocks SIMULASI sessions with 403 to preserve Zero Answer Leakage', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 's1',
      userId: 'user-1',
      tryoutId: 't1',
      mode: 'SIMULASI',
      status: 'IN_PROGRESS',
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/s1/check-answer', {
      method: 'POST',
      body: JSON.stringify({ questionId: 'q1', selectedOptionId: 'opt-a' }),
    });
    const res = await checkAnswerHandler(req, { params: Promise.resolve({ sessionId: 's1' }) });
    expect(res.status).toBe(403);
  });

  it('returns instant score and explanation in LATIHAN mode', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 's-lat',
      userId: 'user-1',
      tryoutId: 't1',
      mode: 'LATIHAN',
      status: 'IN_PROGRESS',
    } as any);

    vi.mocked(db.question.findFirst).mockResolvedValueOnce({
      id: 'q1',
      tryoutId: 't1',
      explanation: 'Kunci Jawaban: B. Karena pola naik dua kali lipat.',
      explanationImageUrl: null,
      options: [
        { id: 'opt-a', key: 'A', text: '10', score: 0 },
        { id: 'opt-b', key: 'B', text: '20', score: 5 },
      ],
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/s-lat/check-answer', {
      method: 'POST',
      body: JSON.stringify({ questionId: 'q1', selectedOptionId: 'opt-b' }),
    });
    const res = await checkAnswerHandler(req, { params: Promise.resolve({ sessionId: 's-lat' }) });
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.isCorrect).toBe(true);
    expect(body.scoreAwarded).toBe(5);
    expect(body.correctOptionKey).toBe('B');
    expect(body.explanation).toContain('pola naik dua kali lipat');
    expect(db.examAnswer.upsert).toHaveBeenCalledTimes(1);
  });
});
