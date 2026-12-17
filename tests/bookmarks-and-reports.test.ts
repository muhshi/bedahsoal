import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import {
  GET as getBookmarksHandler,
  POST as toggleBookmarkHandler,
  DELETE as deleteBookmarkHandler,
} from '@/app/api/user/bookmarks/route';
import { POST as reportQuestionHandler } from '@/app/api/questions/[questionId]/report/route';
import { db } from '@/lib/db';
import { auth } from '@/auth';

vi.mock('@/auth', () => ({ auth: vi.fn() }));
vi.mock('@/lib/db', () => ({
  db: {
    bookmark: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
      deleteMany: vi.fn(),
    },
    question: { findUnique: vi.fn() },
    questionReport: { create: vi.fn() },
  },
}));

describe('Bookmarks & Question Reports APIs', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(auth).mockResolvedValue({ user: { id: 'user-1' } } as any);
  });

  it('GET /api/user/bookmarks returns 401 when unauthenticated', async () => {
    vi.mocked(auth).mockResolvedValueOnce(null as any);
    const res = await getBookmarksHandler();
    expect(res.status).toBe(401);
  });

  it('POST /api/user/bookmarks creates bookmark when absent and deletes when present', async () => {
    vi.mocked(db.bookmark.findUnique).mockResolvedValueOnce(null);
    vi.mocked(db.question.findUnique).mockResolvedValueOnce({ id: 'q-1' } as any);
    vi.mocked(db.bookmark.create).mockResolvedValueOnce({ id: 'bm-1' } as any);

    const req1 = new NextRequest('http://localhost:3000/api/user/bookmarks', {
      method: 'POST',
      body: JSON.stringify({ questionId: 'q-1' }),
    });
    const res1 = await toggleBookmarkHandler(req1);
    const body1 = await res1.json();
    expect(res1.status).toBe(201);
    expect(body1.bookmarked).toBe(true);

    vi.mocked(db.bookmark.findUnique).mockResolvedValueOnce({ id: 'bm-1' } as any);
    const req2 = new NextRequest('http://localhost:3000/api/user/bookmarks', {
      method: 'POST',
      body: JSON.stringify({ questionId: 'q-1' }),
    });
    const res2 = await toggleBookmarkHandler(req2);
    const body2 = await res2.json();
    expect(res2.status).toBe(200);
    expect(body2.bookmarked).toBe(false);
  });

  it('DELETE /api/user/bookmarks deletes matching bookmark', async () => {
    vi.mocked(db.bookmark.deleteMany).mockResolvedValueOnce({ count: 1 } as any);
    const req = new NextRequest('http://localhost:3000/api/user/bookmarks?questionId=q-1', {
      method: 'DELETE',
    });
    const res = await deleteBookmarkHandler(req);
    expect(res.status).toBe(200);
    expect(db.bookmark.deleteMany).toHaveBeenCalledWith({
      where: { userId: 'user-1', questionId: 'q-1' },
    });
  });

  it('POST /api/questions/[questionId]/report validates payload and creates report', async () => {
    const badReq = new NextRequest('http://localhost:3000/api/questions/q-1/report', {
      method: 'POST',
      body: JSON.stringify({ category: 'INVALID', note: 'Ada kesalahan ketik.' }),
    });
    const badRes = await reportQuestionHandler(badReq, {
      params: Promise.resolve({ questionId: 'q-1' }),
    });
    expect(badRes.status).toBe(400);

    const shortReq = new NextRequest('http://localhost:3000/api/questions/q-1/report', {
      method: 'POST',
      body: JSON.stringify({ category: 'TYPO', note: 'abc' }),
    });
    const shortRes = await reportQuestionHandler(shortReq, {
      params: Promise.resolve({ questionId: 'q-1' }),
    });
    expect(shortRes.status).toBe(400);

    vi.mocked(db.question.findUnique).mockResolvedValueOnce({ id: 'q-1' } as any);
    vi.mocked(db.questionReport.create).mockResolvedValueOnce({
      id: 'rep-1',
      questionId: 'q-1',
      category: 'WRONG_KEY',
      status: 'OPEN',
      createdAt: new Date('2026-12-17T10:00:00Z'),
    } as any);

    const goodReq = new NextRequest('http://localhost:3000/api/questions/q-1/report', {
      method: 'POST',
      body: JSON.stringify({
        category: 'WRONG_KEY',
        note: 'Hasil hitungan seharusnya 24 bukan 20.',
        examSessionId: 'sess-1',
      }),
    });
    const goodRes = await reportQuestionHandler(goodReq, {
      params: Promise.resolve({ questionId: 'q-1' }),
    });
    const goodBody = await goodRes.json();

    expect(goodRes.status).toBe(201);
    expect(goodBody.report.id).toBe('rep-1');
    expect(goodBody.report.status).toBe('OPEN');
  });
});
