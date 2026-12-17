import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin-auth';
import { fetchAdminAnalytics } from '@/lib/admin-analytics';

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
}

export async function GET() {
  const adminCheck = await requireAdmin();
  if (!adminCheck.ok) return adminCheck.response;

  try {
    const [
      totalUsers,
      completedSessions,
      passedSessions,
      totalQuestions,
      openReports,
      feedbacks,
      packages,
      recentTransactions,
      analytics,
    ] = await Promise.all([
      db.user.count(),
      db.examSession.count({ where: { status: 'COMPLETED' } }),
      db.examSession.count({ where: { status: 'COMPLETED', isPassed: true } }),
      db.question.count(),
      db.questionReport.count({ where: { status: 'OPEN' } }),
      db.examFeedback.findMany({
        select: {
          uiFlowRating: true,
          difficultyRating: true,
          examSession: { select: { tryoutId: true } },
        },
      }),
      db.package.findMany({
        orderBy: [{ examType: 'asc' }, { createdAt: 'desc' }],
        include: {
          tryouts: {
            select: {
              id: true,
              title: true,
              totalQuestions: true,
              _count: { select: { examSessions: true } },
            },
          },
        },
      }),
      db.transaction.findMany({
        orderBy: { createdAt: 'desc' },
        take: 25,
        include: {
          user: { select: { name: true, email: true } },
          package: { select: { title: true } },
        },
      }),
      fetchAdminAnalytics(),
    ]);

    const uiRatings = feedbacks
      .map((f) => f.uiFlowRating)
      .filter((v): v is number => typeof v === 'number');
    const diffRatings = feedbacks.map((f) => f.difficultyRating);

    const difficultyByTryout = new Map<string, number[]>();
    for (const f of feedbacks) {
      const tid = f.examSession?.tryoutId;
      if (!tid) continue;
      if (!difficultyByTryout.has(tid)) difficultyByTryout.set(tid, []);
      difficultyByTryout.get(tid)!.push(f.difficultyRating);
    }

    const passRate =
      completedSessions > 0 ? Math.round((passedSessions / completedSessions) * 100) : 0;

    return NextResponse.json({
      metrics: {
        totalUsers,
        completedSessions,
        passedSessions,
        passRate,
        totalPackages: packages.length,
        totalQuestions,
        totalFeedbacks: feedbacks.length,
        avgUiFlowRating: avg(uiRatings),
        avgDifficultyRating: avg(diffRatings),
        openReports,
      },
      packages: packages.map((pkg) => {
        const totalSessions = pkg.tryouts.reduce((acc, t) => acc + t._count.examSessions, 0);
        const totalPkgQuestions = pkg.tryouts.reduce((acc, t) => acc + t.totalQuestions, 0);
        const tryoutDiffs = pkg.tryouts.flatMap((t) => difficultyByTryout.get(t.id) ?? []);
        return {
          id: pkg.id,
          slug: pkg.slug,
          title: pkg.title,
          examType: pkg.examType,
          price: pkg.price,
          isFree: pkg.isFree,
          isActive: pkg.isActive,
          totalQuestions: totalPkgQuestions,
          totalSessions,
          avgDifficulty: avg(tryoutDiffs),
          feedbackCount: tryoutDiffs.length,
        };
      }),
      recentTransactions: recentTransactions.map((tx) => ({
        id: tx.id,
        merchantOrderId: tx.merchantOrderId,
        amount: tx.amount,
        status: tx.status,
        paymentMethod: tx.paymentMethod,
        createdAt: tx.createdAt instanceof Date ? tx.createdAt.toISOString() : tx.createdAt,
        user: tx.user,
        packageTitle: tx.package?.title ?? '-',
      })),
      analytics,
    });
  } catch (error) {
    console.error('Error loading admin overview:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memuat ringkasan admin.' },
      { status: 500 }
    );
  }
}
