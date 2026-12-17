import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';

function computeAverage(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, value) => acc + value, 0);
  return Number((sum / values.length).toFixed(2));
}

export async function GET(_request: NextRequest) {
  try {
    let authenticatedUserId: string | undefined;
    try {
      authenticatedUserId = (await auth())?.user?.id;
    } catch {
      authenticatedUserId = undefined;
    }

    if (!authenticatedUserId) {
      return NextResponse.json(
        { error: 'Silakan masuk ke akun Anda terlebih dahulu.' },
        { status: 401 }
      );
    }

    const user = await db.user.findUnique({
      where: { id: authenticatedUserId },
      select: { id: true, role: true },
    });

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Akses ditolak' }, { status: 403 });
    }

    const feedbacks = await db.examFeedback.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        examSession: {
          select: {
            id: true,
            tryoutId: true,
            totalScore: true,
            isPassed: true,
            tryout: {
              select: {
                title: true,
              },
            },
          },
        },
      },
    });

    const total = feedbacks.length;
    const uiFlowRatings = feedbacks
      .map((f) => f.uiFlowRating)
      .filter((v): v is number => typeof v === 'number');
    const avgUiFlowRating = computeAverage(uiFlowRatings);
    const avgDifficultyRating = computeAverage(feedbacks.map((f) => f.difficultyRating));

    const items = feedbacks.map((fb) => ({
      id: fb.id,
      examSessionId: fb.examSessionId,
      userId: fb.userId,
      uiFlowRating: fb.uiFlowRating,
      difficultyRating: fb.difficultyRating,
      suggestion: fb.suggestion,
      createdAt: fb.createdAt instanceof Date ? fb.createdAt.toISOString() : fb.createdAt,
      user: fb.user
        ? {
            name: fb.user.name,
            email: fb.user.email,
          }
        : null,
      examSession: fb.examSession
        ? {
            id: fb.examSession.id,
            tryoutId: fb.examSession.tryoutId,
            totalScore: fb.examSession.totalScore,
            isPassed: fb.examSession.isPassed,
            tryout: fb.examSession.tryout
              ? {
                  title: fb.examSession.tryout.title,
                }
              : null,
          }
        : null,
    }));

    return NextResponse.json({
      total,
      avgUiFlowRating,
      avgDifficultyRating,
      items,
    });
  } catch (error) {
    console.error('Error fetching admin feedback:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memuat daftar feedback.' },
      { status: 500 }
    );
  }
}
