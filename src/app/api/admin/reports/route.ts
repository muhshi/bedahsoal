import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin-auth';
import { QuestionReportStatus } from '@prisma/client';

export async function GET(request: NextRequest) {
  const adminCheck = await requireAdmin();
  if (!adminCheck.ok) return adminCheck.response;

  try {
    const statusParam = request.nextUrl.searchParams.get('status')?.toUpperCase();
    const validStatuses: QuestionReportStatus[] = ['OPEN', 'RESOLVED', 'DISMISSED'];
    const whereClause =
      statusParam && validStatuses.includes(statusParam as QuestionReportStatus)
        ? { status: statusParam as QuestionReportStatus }
        : {};

    const reports = await db.questionReport.findMany({
      where: whereClause,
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
    });

    return NextResponse.json({
      total: reports.length,
      items: reports.map((r) => ({
        id: r.id,
        questionId: r.questionId,
        examSessionId: r.examSessionId,
        category: r.category,
        note: r.note,
        status: r.status,
        createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : r.createdAt,
        resolvedAt: r.resolvedAt instanceof Date ? r.resolvedAt.toISOString() : r.resolvedAt,
        user: r.user,
        question: r.question,
      })),
    });
  } catch (error) {
    console.error('Error loading admin question reports:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memuat laporan soal.' },
      { status: 500 }
    );
  }
}
