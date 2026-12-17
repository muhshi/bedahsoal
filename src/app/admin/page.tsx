import { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { auth } from '@/auth';
import { db } from '@/lib/db';
import { UserNav } from '@/components/auth/UserNav';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';
import { fetchAdminAnalytics } from '@/lib/admin-analytics';

export const metadata: Metadata = {
  title: 'Panel Admin - BedahSoal',
  description: 'Panel evaluasi feedback peserta, laporan soal, dan statistik bank soal BedahSoal.',
};

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
}

async function AdminContent() {
  let userId: string | undefined;
  try {
    userId = (await auth())?.user?.id;
  } catch {
    userId = undefined;
  }

  const dbUser = userId
    ? await db.user.findUnique({ where: { id: userId }, select: { id: true, role: true } })
    : null;

  if (!dbUser || dbUser.role !== 'ADMIN') {
    return (
      <div className="min-h-screen flex flex-col bg-paper text-ink">
        <UserNav />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="editorial-card max-w-md w-full p-8 text-center space-y-4">
            <div className="mx-auto w-12 h-12 border border-red-stamp bg-red-stamp/10 text-red-stamp flex items-center justify-center">
              <ShieldAlert className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-ink">Akses Khusus Admin</h1>
            <p className="font-sans text-sm text-ink-2 leading-relaxed">
              Halaman ini hanya dapat dibuka oleh akun dengan peran Administrator BedahSoal.
            </p>
            <div className="pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center h-10 px-5 border border-ink bg-ink text-paper font-mono text-xs font-semibold uppercase tracking-wider hover:bg-red-stamp hover:border-red-stamp transition"
              >
                Kembali ke Rapor
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const [
    totalUsers,
    completedSessions,
    passedSessions,
    totalQuestions,
    openReports,
    feedbacks,
    reports,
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
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        user: { select: { name: true, email: true } },
        examSession: {
          select: {
            id: true,
            tryoutId: true,
            totalScore: true,
            isPassed: true,
            tryout: { select: { title: true } },
          },
        },
      },
    }),
    db.questionReport.findMany({
      orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
      take: 100,
      include: {
        user: { select: { name: true, email: true } },
        question: {
          select: {
            id: true,
            orderNumber: true,
            category: true,
            subTopic: true,
            text: true,
            tryout: { select: { id: true, title: true } },
          },
        },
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

  const metrics = {
    totalUsers,
    completedSessions,
    passedSessions,
    passRate:
      completedSessions > 0 ? Math.round((passedSessions / completedSessions) * 100) : 0,
    totalPackages: packages.length,
    totalQuestions,
    totalFeedbacks: feedbacks.length,
    avgUiFlowRating: avg(uiRatings),
    avgDifficultyRating: avg(diffRatings),
    openReports,
  };

  return (
    <AdminDashboardClient
      metrics={metrics}
      feedbacks={feedbacks.map((fb) => ({
        id: fb.id,
        examSessionId: fb.examSessionId,
        uiFlowRating: fb.uiFlowRating,
        difficultyRating: fb.difficultyRating,
        suggestion: fb.suggestion,
        createdAt: fb.createdAt.toISOString(),
        user: fb.user,
        examSession: fb.examSession
          ? {
              id: fb.examSession.id,
              totalScore: fb.examSession.totalScore,
              isPassed: fb.examSession.isPassed,
              tryout: fb.examSession.tryout,
            }
          : null,
      }))}
      reports={reports.map((r) => ({
        id: r.id,
        questionId: r.questionId,
        category: r.category,
        note: r.note,
        status: r.status,
        createdAt: r.createdAt.toISOString(),
        resolvedAt: r.resolvedAt ? r.resolvedAt.toISOString() : null,
        user: r.user,
        question: r.question,
      }))}
      packages={packages.map((pkg) => {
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
      })}
      recentTransactions={recentTransactions.map((tx) => ({
        id: tx.id,
        merchantOrderId: tx.merchantOrderId,
        amount: tx.amount,
        status: tx.status,
        paymentMethod: tx.paymentMethod,
        createdAt: tx.createdAt.toISOString(),
        user: tx.user,
        packageTitle: tx.package?.title ?? '-',
      }))}
      analytics={analytics}
    />
  );
}

function AdminSkeleton() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-paper p-6">
      <div className="editorial-card flex flex-col items-center max-w-sm text-center p-8">
        <div className="w-10 h-10 mb-4 border-2 border-ink border-t-red-stamp animate-spin" aria-hidden="true" />
        <h2 className="font-serif text-2xl font-bold text-ink">Memuat Panel Admin...</h2>
        <p className="font-sans text-xs text-ink-3 mt-1.5">
          Mengambil ringkasan metrik, feedback peserta, dan laporan soal.
        </p>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminContent />
    </Suspense>
  );
}
