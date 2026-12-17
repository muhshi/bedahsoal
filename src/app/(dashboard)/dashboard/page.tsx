import { Suspense } from 'react';
import { Metadata } from 'next';
import { db } from '@/lib/db';
import { auth } from '@/auth';
import { DashboardClient } from '@/components/dashboard/DashboardClient';
import { DashboardAuthGate } from '@/components/dashboard/DashboardAuthGate';
import { computeTopicDiagnostics, AnswerDiagnosticInput } from '@/lib/diagnostics';

export const metadata: Metadata = {
  title: 'Dashboard & Riwayat Ujian - BedahSoal',
  description: 'Pantau riwayat tryout, perkembangan skor, dan analisis kelemahan materi ujian Anda di BedahSoal.',
};

async function DashboardContent() {
  let authSession = null;
  try {
    authSession = await auth();
  } catch {
    authSession = null;
  }
  const userId = authSession?.user?.id;

  if (!userId) {
    return <DashboardAuthGate />;
  }

  let sessions: any[] = [];
  let userAnswers: any[] = [];
  let savedBookmarks: any[] = [];

  try {
    const [fetchedSessions, fetchedAnswers, fetchedBookmarks] = await Promise.all([
      db.examSession.findMany({
        where: { userId },
        include: {
          feedback: {
            select: { id: true },
          },
          tryout: {
            select: {
              id: true,
              title: true,
              examType: true,
              durationMinutes: true,
              totalQuestions: true,
            },
          },
        },
        orderBy: { startedAt: 'desc' },
        take: 50,
      }),
      db.examAnswer.findMany({
        where: {
          examSession: {
            userId,
            status: 'COMPLETED',
            feedback: { isNot: null },
          },
        },
        select: {
          scoreAwarded: true,
          question: {
            select: {
              category: true,
              subTopic: true,
              options: {
                select: {
                  score: true,
                },
              },
            },
          },
        },
        take: 500,
      }),
      typeof db.bookmark?.findMany === 'function'
        ? db.bookmark.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 25,
            include: {
              question: {
                select: {
                  id: true,
                  orderNumber: true,
                  category: true,
                  subTopic: true,
                  text: true,
                  explanation: true,
                  tryout: {
                    select: {
                      title: true,
                    },
                  },
                },
              },
            },
          })
        : Promise.resolve([]),
    ]);

    sessions = fetchedSessions;
    userAnswers = fetchedAnswers;
    savedBookmarks = fetchedBookmarks;
  } catch (err) {
    console.error('Failed to load dashboard data:', err);
  }

  const completedSessions = sessions.filter((s) => s.status === 'COMPLETED');
  const unlockedSessions = completedSessions.filter((s) => Boolean(s.feedback));
  const stats = {
    total: sessions.length,
    completed: completedSessions.length,
    passed: unlockedSessions.filter((s) => s.isPassed).length,
    averageScore:
      unlockedSessions.length > 0
        ? Math.round(
            unlockedSessions.reduce((acc, curr) => acc + curr.totalScore, 0) /
              unlockedSessions.length
          )
        : 0,
    highestScore:
      unlockedSessions.length > 0
        ? Math.max(...unlockedSessions.map((s) => s.totalScore))
        : 0,
  };

  const DAY_MS = 24 * 60 * 60 * 1000;
  const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
  const nowWib = new Date(Date.now() + WIB_OFFSET_MS);
  const todayWibStart = Date.UTC(
    nowWib.getUTCFullYear(),
    nowWib.getUTCMonth(),
    nowWib.getUTCDate()
  );
  const rhythmDays = Array.from({ length: 14 }, () => 0);

  for (const s of sessions) {
    const startedWib = new Date(new Date(s.startedAt).getTime() + WIB_OFFSET_MS);
    const startedWibStart = Date.UTC(
      startedWib.getUTCFullYear(),
      startedWib.getUTCMonth(),
      startedWib.getUTCDate()
    );
    const diffDays = Math.floor((todayWibStart - startedWibStart) / DAY_MS);
    if (diffDays >= 0 && diffDays < 14) {
      rhythmDays[13 - diffDays] += 1;
    }
  }

  const diagnosticInputs: AnswerDiagnosticInput[] = userAnswers.map((a) => {
    const maxScore =
      a.question.options && a.question.options.length > 0
        ? Math.max(...a.question.options.map((o: any) => o.score))
        : 5;
    return {
      category: a.question.category,
      subTopic: a.question.subTopic,
      scoreAwarded: a.scoreAwarded,
      maxScore: maxScore > 0 ? maxScore : 5,
    };
  });

  const diagnostics = computeTopicDiagnostics(diagnosticInputs);

  const user = authSession!.user!;

  const serializedSessions = sessions.map((s) => {
    const hasFeedback = Boolean(s.feedback);
    const isLocked = s.status === 'COMPLETED' && !hasFeedback;
    const endDate = s.submittedAt ?? s.finishedAt ?? null;
    return {
      ...s,
      hasFeedback,
      totalScore: isLocked ? null : s.totalScore,
      subtestScores: isLocked ? null : s.subtestScores,
      isPassed: isLocked ? false : s.isPassed,
      startedAt: s.startedAt.toISOString(),
      finishedAt: endDate ? new Date(endDate).toISOString() : null,
    };
  });

  const serializedBookmarks = savedBookmarks.map((b) => ({
    id: b.id,
    questionId: b.questionId,
    orderNumber: b.question.orderNumber,
    category: b.question.category,
    subTopic: b.question.subTopic,
    text: b.question.text,
    explanation: b.question.explanation,
    tryoutTitle: b.question.tryout?.title ?? 'Paket Ujian',
    createdAt: b.createdAt instanceof Date ? b.createdAt.toISOString() : String(b.createdAt),
  }));

  return (
    <DashboardClient
      user={user}
      stats={stats}
      sessions={serializedSessions}
      diagnostics={diagnostics}
      rhythmDays={rhythmDays}
      bookmarks={serializedBookmarks}
    />
  );
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-paper p-6">
      <div className="flex flex-col items-center max-w-sm text-center border border-ink bg-white p-8 shadow-paper">
        <div className="w-10 h-10 mb-4 border-2 border-ink border-t-red-stamp animate-spin" aria-hidden="true" />
        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-red-stamp">
          Arsip 00 / Rapor
        </p>
        <h2 className="font-serif text-2xl font-bold text-ink mt-2">Memuat Dashboard...</h2>
        <p className="font-mono text-xs text-ink-3 mt-1 uppercase tracking-wider">
          Mengambil data riwayat tryout dan statistik ujian Anda.
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
