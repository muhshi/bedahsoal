import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { auth } from '@/auth';

export async function GET() {
  try {
    let authSession = null;
    try {
      authSession = await auth();
    } catch {
      authSession = null;
    }
    const userId = authSession?.user?.id;

    if (!userId) {
      return NextResponse.json(
        { error: 'Silakan masuk ke akun Anda terlebih dahulu untuk melihat riwayat ujian.' },
        { status: 401 }
      );
    }

    const sessions = await db.examSession.findMany({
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
    });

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

    const sanitizedSessions = sessions.map((s) => {
      const hasFeedback = Boolean(s.feedback);
      const isLocked = s.status === 'COMPLETED' && !hasFeedback;
      return {
        ...s,
        hasFeedback,
        totalScore: isLocked ? null : s.totalScore,
        subtestScores: isLocked ? null : s.subtestScores,
        isPassed: isLocked ? false : s.isPassed,
      };
    });

    return NextResponse.json({
      success: true,
      user: authSession!.user,
      stats,
      sessions: sanitizedSessions,
    });
  } catch (err: any) {
    console.error('Failed to get user history:', err);
    return NextResponse.json(
      { error: 'Gagal memuat riwayat ujian' },
      { status: 500 }
    );
  }
}
