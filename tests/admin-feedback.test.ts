import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { GET as getAdminFeedbackHandler } from '@/app/api/admin/feedback/route';
import { db } from '@/lib/db';
import { auth } from '@/auth';

vi.mock('@/auth', () => ({ auth: vi.fn() }));
vi.mock('@/lib/db', () => ({
  db: {
    user: { findUnique: vi.fn() },
    examFeedback: { findMany: vi.fn() },
  },
}));

describe('Admin Feedback API: GET /api/admin/feedback', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns 401 when unauthenticated', async () => {
    vi.mocked(auth).mockResolvedValueOnce(null as any);

    const req = new NextRequest('http://localhost:3000/api/admin/feedback');
    const res = await getAdminFeedbackHandler(req);

    expect(res.status).toBe(401);
  });

  it('returns 403 when authenticated user is not ADMIN', async () => {
    vi.mocked(auth).mockResolvedValueOnce({ user: { id: 'user-1' } } as any);
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: 'user-1',
      role: 'USER',
    } as any);

    const req = new NextRequest('http://localhost:3000/api/admin/feedback');
    const res = await getAdminFeedbackHandler(req);

    expect(res.status).toBe(403);
  });

  it('returns 200 with aggregated averages and items ordered by createdAt desc for ADMIN', async () => {
    vi.mocked(auth).mockResolvedValueOnce({ user: { id: 'admin-1' } } as any);
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: 'admin-1',
      role: 'ADMIN',
    } as any);
    vi.mocked(db.examFeedback.findMany).mockResolvedValueOnce([
      {
        id: 'fb-2',
        examSessionId: 'sess-2',
        userId: 'u-2',
        uiFlowRating: 5,
        difficultyRating: 4,
        suggestion: 'Navigasi lancar, soal HOTS mantap.',
        createdAt: new Date('2026-12-16T10:00:00Z'),
        user: { name: 'Budi', email: 'budi@example.com' },
        examSession: {
          id: 'sess-2',
          tryoutId: 't-1',
          totalScore: 415,
          isPassed: true,
          tryout: { title: 'SKD CPNS 2026 Paket 1' },
        },
      },
      {
        id: 'fb-1',
        examSessionId: 'sess-1',
        userId: 'u-1',
        uiFlowRating: 4,
        difficultyRating: 3,
        suggestion: 'Cukup jelas dan nyaman di HP.',
        createdAt: new Date('2026-12-15T10:00:00Z'),
        user: { name: 'Siti', email: 'siti@example.com' },
        examSession: {
          id: 'sess-1',
          tryoutId: 't-2',
          totalScore: 390,
          isPassed: true,
          tryout: { title: 'SKD CPNS 2026 Paket 2' },
        },
      },
    ] as any);

    const req = new NextRequest('http://localhost:3000/api/admin/feedback');
    const res = await getAdminFeedbackHandler(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.total).toBe(2);
    expect(body.avgUiFlowRating).toBe(4.5);
    expect(body.avgDifficultyRating).toBe(3.5);
    expect(body.items).toHaveLength(2);
    expect(body.items[0].id).toBe('fb-2');
    expect(body.items[0].examSession.tryout.title).toBe('SKD CPNS 2026 Paket 1');
    expect(body.items[0].user).toEqual({ name: 'Budi', email: 'budi@example.com' });
    expect(db.examFeedback.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        orderBy: { createdAt: 'desc' },
      })
    );
  });

  it('returns zero averages when no feedback exists', async () => {
    vi.mocked(auth).mockResolvedValueOnce({ user: { id: 'admin-1' } } as any);
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: 'admin-1',
      role: 'ADMIN',
    } as any);
    vi.mocked(db.examFeedback.findMany).mockResolvedValueOnce([]);

    const req = new NextRequest('http://localhost:3000/api/admin/feedback');
    const res = await getAdminFeedbackHandler(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body).toEqual({
      total: 0,
      avgUiFlowRating: 0,
      avgDifficultyRating: 0,
      items: [],
    });
  });
});
