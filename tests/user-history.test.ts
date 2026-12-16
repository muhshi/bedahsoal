import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GET as getHistoryHandler } from '@/app/api/user/history/route';
import { auth } from '@/auth';
import { db } from '@/lib/db';

vi.mock('@/auth', () => ({
  auth: vi.fn(),
}));

const defaultSessionFixture = {
  id: 'test-session-1',
  userId: 'user-1',
  tryoutId: 'tryout-tiu-60',
  mode: 'SIMULASI',
  status: 'COMPLETED',
  startedAt: new Date('2026-11-22T08:00:00Z'),
  submittedAt: new Date('2026-11-22T08:50:00Z'),
  totalScore: 165,
  isPassed: true,
  subtestScores: { TIU: 165 },
  scoreBknBreakdown: { tiu: 165 },
  scoreNegativeBreakdown: null,
  feedback: { id: 'fb-1' },
  tryout: {
    id: 'tryout-tiu-60',
    title: 'Simulasi Mandiri TIU 60 Soal',
    examType: 'SKD_CPNS',
    durationMinutes: 60,
    totalQuestions: 60,
    passingGrade: { tiu: 80 },
  },
};

vi.mock('@/lib/db', () => ({
  db: {
    examSession: {
      findMany: vi.fn(),
    },
  },
}));

describe('User History API: GET /api/user/history', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(auth).mockResolvedValue({
      user: { id: 'user-1', name: 'Peserta Uji', email: 'peserta@example.com' },
    } as any);
    vi.mocked(db.examSession.findMany).mockResolvedValue([defaultSessionFixture] as any);
  });

  it('should return 401 when user is not authenticated', async () => {
    vi.mocked(auth).mockResolvedValueOnce(null as any);
    const res = await getHistoryHandler();
    expect(res.status).toBe(401);
  });

  it('should return 200 with user session history and stats', async () => {
    const res = await getHistoryHandler();
    expect(res.status).toBe(200);

    const findManyArgs = vi.mocked(db.examSession.findMany).mock.calls[0][0] as any;
    expect(findManyArgs.include.feedback).toEqual({ select: { id: true } });

    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.stats).toBeDefined();
    expect(body.stats.total).toBe(1);
    expect(body.stats.completed).toBe(1);
    expect(body.stats.passed).toBe(1);
    expect(body.stats.averageScore).toBe(165);
    expect(body.stats.highestScore).toBe(165);
    expect(body.sessions).toHaveLength(1);
    expect(body.sessions[0].hasFeedback).toBe(true);
    expect(body.sessions[0].tryout.title).toBe('Simulasi Mandiri TIU 60 Soal');
  });

  it('redacts scores and excludes un-feedbacked completed sessions from stats', async () => {
    vi.mocked(db.examSession.findMany).mockResolvedValueOnce([
      {
        ...defaultSessionFixture,
        id: 'unlocked-session',
        totalScore: 400,
        isPassed: true,
        subtestScores: { TWK: 100, TIU: 130, TKP: 170 },
        feedback: { id: 'fb-unlocked' },
      },
      {
        ...defaultSessionFixture,
        id: 'locked-session',
        totalScore: 450,
        isPassed: true,
        subtestScores: { TWK: 120, TIU: 150, TKP: 180 },
        feedback: null,
      },
    ] as any);

    const res = await getHistoryHandler();
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.stats.total).toBe(2);
    expect(body.stats.completed).toBe(2);
    expect(body.stats.passed).toBe(1);
    expect(body.stats.averageScore).toBe(400);
    expect(body.stats.highestScore).toBe(400);

    const unlocked = body.sessions.find((s: any) => s.id === 'unlocked-session');
    const locked = body.sessions.find((s: any) => s.id === 'locked-session');

    expect(unlocked.hasFeedback).toBe(true);
    expect(unlocked.totalScore).toBe(400);
    expect(unlocked.isPassed).toBe(true);
    expect(unlocked.subtestScores).toEqual({ TWK: 100, TIU: 130, TKP: 170 });

    expect(locked.hasFeedback).toBe(false);
    expect(locked.totalScore).toBeNull();
    expect(locked.subtestScores).toBeNull();
    expect(locked.isPassed).toBe(false);
  });
});
