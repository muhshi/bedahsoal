import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { GET as getOverviewHandler } from '@/app/api/admin/overview/route';
import { GET as getReportsHandler } from '@/app/api/admin/reports/route';
import { PATCH as patchReportHandler } from '@/app/api/admin/reports/[reportId]/route';
import { db } from '@/lib/db';
import { auth } from '@/auth';

vi.mock('@/auth', () => ({ auth: vi.fn() }));
vi.mock('@/lib/db', () => ({
  db: {
    user: { findUnique: vi.fn(), count: vi.fn() },
    examSession: { count: vi.fn(), findMany: vi.fn() },
    question: { count: vi.fn() },
    questionReport: {
      count: vi.fn(),
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    examFeedback: { findMany: vi.fn(), count: vi.fn() },
    examAnswer: { findMany: vi.fn() },
    pageView: { findMany: vi.fn() },
    package: { findMany: vi.fn() },
    transaction: { findMany: vi.fn() },
    auditLog: { create: vi.fn() },
  },
}));

describe('Admin Dashboard APIs', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('blocks non-admin users from /api/admin/overview with 403', async () => {
    vi.mocked(auth).mockResolvedValueOnce({ user: { id: 'u1' } } as any);
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({ id: 'u1', role: 'USER' } as any);

    const res = await getOverviewHandler();
    expect(res.status).toBe(403);
  });

  it('returns aggregated platform metrics and package stats for ADMIN', async () => {
    vi.mocked(auth).mockResolvedValueOnce({ user: { id: 'admin-1' } } as any);
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({ id: 'admin-1', role: 'ADMIN' } as any);
    vi.mocked(db.user.count).mockResolvedValue(42);
    vi.mocked(db.examSession.count)
      .mockResolvedValueOnce(20)
      .mockResolvedValueOnce(12);
    vi.mocked(db.question.count).mockResolvedValueOnce(1110);
    vi.mocked(db.questionReport.count).mockResolvedValueOnce(3);
    vi.mocked(db.examFeedback.findMany).mockResolvedValueOnce([
      { uiFlowRating: 5, difficultyRating: 4, examSession: { tryoutId: 't-1' } },
      { uiFlowRating: null, difficultyRating: 3, examSession: { tryoutId: 't-1' } },
    ] as any);
    vi.mocked(db.examFeedback.count).mockResolvedValueOnce(2);
    vi.mocked(db.pageView.findMany).mockResolvedValueOnce([
      {
        path: '/',
        referrer: 'Threads',
        visitorHash: 'v1',
        deviceType: 'MOBILE',
        createdAt: new Date(),
      },
      {
        path: '/katalog',
        referrer: 'Threads',
        visitorHash: 'v1',
        deviceType: 'MOBILE',
        createdAt: new Date(),
      },
    ] as any);
    vi.mocked(db.examSession.findMany).mockResolvedValueOnce([
      {
        id: 's-1',
        userId: 'u-1',
        mode: 'SIMULASI',
        status: 'COMPLETED',
        deadline: new Date(),
        subtestScores: { TWK: 100, TIU: 120, TKP: 180 },
      },
    ] as any);
    vi.mocked(db.examAnswer.findMany).mockResolvedValueOnce([] as any);
    vi.mocked(db.package.findMany).mockResolvedValueOnce([
      {
        id: 'p-1',
        slug: 'skd-cpns-2026-prediksi-1',
        title: 'SKD 2026 P1',
        examType: 'SKD_CPNS',
        price: 29000,
        isFree: true,
        isActive: true,
        tryouts: [
          { id: 't-1', title: 'Tryout 1', totalQuestions: 110, _count: { examSessions: 14 } },
        ],
      },
    ] as any);
    vi.mocked(db.transaction.findMany).mockResolvedValueOnce([] as any);

    const res = await getOverviewHandler();
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.metrics.totalUsers).toBe(42);
    expect(body.metrics.passRate).toBe(60);
    expect(body.metrics.avgUiFlowRating).toBe(5);
    expect(body.metrics.avgDifficultyRating).toBe(3.5);
    expect(body.metrics.openReports).toBe(3);
    expect(body.packages[0].totalSessions).toBe(14);
    expect(body.packages[0].avgDifficulty).toBe(3.5);
    expect(body.analytics.traffic.viewsToday).toBe(2);
    expect(body.analytics.traffic.visitorsToday).toBe(1);
    expect(body.analytics.traffic.topSources[0]).toEqual({
      label: 'Threads',
      count: 2,
      percentage: 100,
    });
    expect(body.analytics.cbt.avgTwkScore).toBe(100);
  });

  it('lists and resolves question reports for ADMIN', async () => {
    vi.mocked(auth).mockResolvedValue({ user: { id: 'admin-1' } } as any);
    vi.mocked(db.user.findUnique).mockResolvedValue({ id: 'admin-1', role: 'ADMIN' } as any);
    vi.mocked(db.questionReport.findMany).mockResolvedValueOnce([
      {
        id: 'rep-1',
        questionId: 'q-1',
        examSessionId: 's-1',
        category: 'TYPO',
        note: 'Salah ejaan pada opsi C',
        status: 'OPEN',
        createdAt: new Date('2026-12-17T10:00:00Z'),
        resolvedAt: null,
        user: { name: 'Rina', email: 'rina@example.com' },
        question: {
          id: 'q-1',
          orderNumber: 12,
          category: 'TWK',
          subTopic: 'Nasionalisme',
          text: 'Contoh soal...',
          tryout: { id: 't-1', title: 'SKD P1' },
        },
      },
    ] as any);

    const listReq = new NextRequest('http://localhost:3000/api/admin/reports?status=OPEN');
    const listRes = await getReportsHandler(listReq);
    const listBody = await listRes.json();
    expect(listRes.status).toBe(200);
    expect(listBody.items).toHaveLength(1);

    vi.mocked(db.questionReport.findUnique).mockResolvedValueOnce({
      id: 'rep-1',
      status: 'OPEN',
      questionId: 'q-1',
    } as any);
    vi.mocked(db.questionReport.update).mockResolvedValueOnce({
      id: 'rep-1',
      status: 'RESOLVED',
      resolvedAt: new Date('2026-12-17T11:00:00Z'),
    } as any);

    const patchReq = new NextRequest('http://localhost:3000/api/admin/reports/rep-1', {
      method: 'PATCH',
      body: JSON.stringify({ status: 'RESOLVED' }),
    });
    const patchRes = await patchReportHandler(patchReq, {
      params: Promise.resolve({ reportId: 'rep-1' }),
    });
    const patchBody = await patchRes.json();
    expect(patchRes.status).toBe(200);
    expect(patchBody.report.status).toBe('RESOLVED');
    expect(db.auditLog.create).toHaveBeenCalledTimes(1);
  });
});
