import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';

export async function GET() {
  try {
    let userId: string | undefined;
    try {
      userId = (await auth())?.user?.id;
    } catch {
      userId = undefined;
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'Silakan masuk ke akun Anda terlebih dahulu.' },
        { status: 401 }
      );
    }

    const bookmarks = await db.bookmark.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        question: {
          select: {
            id: true,
            orderNumber: true,
            category: true,
            subTopic: true,
            text: true,
            imageUrl: true,
            explanation: true,
            tryout: {
              select: {
                id: true,
                title: true,
              },
            },
            options: {
              select: {
                id: true,
                key: true,
                text: true,
                score: true,
              },
              orderBy: { key: 'asc' },
            },
          },
        },
      },
    });

    return NextResponse.json({
      total: bookmarks.length,
      items: bookmarks.map((b) => ({
        id: b.id,
        questionId: b.questionId,
        createdAt: b.createdAt instanceof Date ? b.createdAt.toISOString() : b.createdAt,
        question: b.question,
      })),
    });
  } catch (error) {
    console.error('Error loading user bookmarks:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memuat daftar soal tersimpan.' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    let userId: string | undefined;
    try {
      userId = (await auth())?.user?.id;
    } catch {
      userId = undefined;
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'Silakan masuk ke akun Anda terlebih dahulu.' },
        { status: 401 }
      );
    }

    let body: Record<string, unknown> = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Format body request tidak valid' }, { status: 400 });
    }

    const questionId = typeof body.questionId === 'string' ? body.questionId.trim() : '';
    if (!questionId) {
      return NextResponse.json({ error: 'Parameter questionId diperlukan' }, { status: 400 });
    }

    const existing = await db.bookmark.findUnique({
      where: {
        userId_questionId: {
          userId,
          questionId,
        },
      },
      select: { id: true },
    });

    if (existing) {
      await db.bookmark.delete({ where: { id: existing.id } });
      return NextResponse.json({ success: true, bookmarked: false, questionId });
    }

    const question = await db.question.findUnique({
      where: { id: questionId },
      select: { id: true },
    });

    if (!question) {
      return NextResponse.json({ error: 'Soal tidak ditemukan' }, { status: 404 });
    }

    await db.bookmark.create({
      data: {
        userId,
        questionId,
      },
    });

    return NextResponse.json({ success: true, bookmarked: true, questionId }, { status: 201 });
  } catch (error) {
    console.error('Error toggling bookmark:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat menyimpan soal.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    let userId: string | undefined;
    try {
      userId = (await auth())?.user?.id;
    } catch {
      userId = undefined;
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'Silakan masuk ke akun Anda terlebih dahulu.' },
        { status: 401 }
      );
    }

    const questionId = request.nextUrl.searchParams.get('questionId')?.trim() || '';
    if (!questionId) {
      return NextResponse.json({ error: 'Parameter questionId diperlukan' }, { status: 400 });
    }

    await db.bookmark.deleteMany({
      where: {
        userId,
        questionId,
      },
    });

    return NextResponse.json({ success: true, bookmarked: false, questionId });
  } catch (error) {
    console.error('Error deleting bookmark:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat menghapus simpanan soal.' },
      { status: 500 }
    );
  }
}
