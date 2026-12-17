import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin-auth';
import { QuestionReportStatus } from '@prisma/client';

const ALLOWED_STATUSES: QuestionReportStatus[] = ['OPEN', 'RESOLVED', 'DISMISSED'];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ reportId: string }> }
) {
  const adminCheck = await requireAdmin();
  if (!adminCheck.ok) return adminCheck.response;

  try {
    const { reportId } = await params;
    if (!reportId) {
      return NextResponse.json({ error: 'ID laporan diperlukan' }, { status: 400 });
    }

    let body: Record<string, unknown> = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Format body request tidak valid' }, { status: 400 });
    }

    const nextStatus =
      typeof body.status === 'string' ? body.status.trim().toUpperCase() : '';
    if (!ALLOWED_STATUSES.includes(nextStatus as QuestionReportStatus)) {
      return NextResponse.json({ error: 'Status laporan tidak valid.' }, { status: 400 });
    }

    const existing = await db.questionReport.findUnique({
      where: { id: reportId },
      select: { id: true, status: true, questionId: true },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Laporan soal tidak ditemukan' }, { status: 404 });
    }

    const updated = await db.questionReport.update({
      where: { id: reportId },
      data: {
        status: nextStatus as QuestionReportStatus,
        resolvedAt: nextStatus === 'OPEN' ? null : new Date(),
      },
      select: {
        id: true,
        status: true,
        resolvedAt: true,
      },
    });

    if (typeof db.auditLog?.create === 'function') {
      await db.auditLog.create({
        data: {
          adminId: adminCheck.userId,
          action: 'UPDATE_QUESTION_REPORT_STATUS',
          metadata: {
            reportId: existing.id,
            questionId: existing.questionId,
            previousStatus: existing.status,
            nextStatus,
          },
        },
      });
    }

    return NextResponse.json({
      success: true,
      report: {
        ...updated,
        resolvedAt:
          updated.resolvedAt instanceof Date
            ? updated.resolvedAt.toISOString()
            : updated.resolvedAt,
      },
    });
  } catch (error) {
    console.error('Error updating question report:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memperbarui status laporan.' },
      { status: 500 }
    );
  }
}
