import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST as startSessionHandler } from '@/app/api/sessions/start/route';
import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { auth } from '@/auth';

vi.mock('@/auth', () => ({
  auth: vi.fn(),
}));

vi.mock('@/lib/db', () => ({
  db: {
    tryout: {
      findUnique: vi.fn(),
    },
    package: {
      findUnique: vi.fn(),
    },
    userPackage: {
      findUnique: vi.fn(),
    },
    examSession: {
      create: vi.fn(),
      count: vi.fn(),
    },
  },
}));

describe('Session Lifecycle: POST /api/sessions/start', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(auth).mockResolvedValue({ user: { id: 'user-1' } } as any);
    vi.mocked(db.examSession.count).mockResolvedValue(0);
  });

  it('should return 401 when user is not authenticated', async () => {
    vi.mocked(auth).mockResolvedValueOnce(null as any);
    vi.mocked(db.tryout.findUnique).mockResolvedValueOnce({
      id: 'tryout-tiu-60',
      title: 'Simulasi TIU',
      durationMinutes: 60,
      totalQuestions: 60,
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/start', {
      method: 'POST',
      body: JSON.stringify({ tryoutId: 'tryout-tiu-60' }),
    });

    const res = await startSessionHandler(req);
    expect(res.status).toBe(401);
    const body = await res.json();
    expect(body.error).toContain('Silakan masuk');
  });

  it('should return 400 when tryoutId is missing', async () => {
    const req = new NextRequest('http://localhost:3000/api/sessions/start', {
      method: 'POST',
      body: JSON.stringify({}),
    });

    const res = await startSessionHandler(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('tryoutId diperlukan');
  });

  it('should return 404 when tryout does not exist', async () => {
    vi.mocked(db.tryout.findUnique).mockResolvedValueOnce(null);

    const req = new NextRequest('http://localhost:3000/api/sessions/start', {
      method: 'POST',
      body: JSON.stringify({ tryoutId: 'non-existent' }),
    });

    const res = await startSessionHandler(req);
    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.error).toContain('Tryout tidak ditemukan');
  });

  it('should create a fresh exam session and return sessionId', async () => {
    vi.mocked(db.tryout.findUnique).mockResolvedValueOnce({
      id: 'tryout-tiu-60',
      title: 'Simulasi TIU',
      durationMinutes: 60,
      totalQuestions: 60,
    } as any);

    vi.mocked(db.examSession.create).mockResolvedValueOnce({
      id: 'session-unique-abc123xyz',
      tryoutId: 'tryout-tiu-60',
      userId: 'user-1',
      status: 'IN_PROGRESS',
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/start', {
      method: 'POST',
      body: JSON.stringify({ tryoutId: 'tryout-tiu-60' }),
    });

    const res = await startSessionHandler(req);
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.sessionId).toBe('session-unique-abc123xyz');
    expect(body.examUrl).toBe('/exam/session-unique-abc123xyz');

    const createArgs = vi.mocked(db.examSession.create).mock.calls[0][0] as any;
    expect(createArgs.data).toMatchObject({
      userId: 'user-1',
      tryoutId: 'tryout-tiu-60',
      mode: 'SIMULASI',
      status: 'IN_PROGRESS',
      attemptNumber: 1,
      rankEligible: true,
    });
    expect(new Date(createArgs.data.deadline).getTime()).toBeGreaterThan(
      new Date(createArgs.data.startedAt).getTime()
    );
  });

  it('marks a second simulation attempt as not rank eligible', async () => {
    vi.mocked(db.tryout.findUnique).mockResolvedValueOnce({
      id: 'tryout-tiu-60',
      title: 'Simulasi TIU',
      durationMinutes: 60,
      totalQuestions: 60,
    } as any);
    vi.mocked(db.examSession.count).mockResolvedValueOnce(1);
    vi.mocked(db.examSession.create).mockResolvedValueOnce({
      id: 'session-second-attempt',
      tryoutId: 'tryout-tiu-60',
      userId: 'user-1',
      status: 'IN_PROGRESS',
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/start', {
      method: 'POST',
      body: JSON.stringify({ tryoutId: 'tryout-tiu-60' }),
    });

    const res = await startSessionHandler(req);
    expect(res.status).toBe(201);

    const createArgs = vi.mocked(db.examSession.create).mock.calls[0][0] as any;
    expect(createArgs.data.attemptNumber).toBe(2);
    expect(createArgs.data.rankEligible).toBe(false);
  });

  it('allows starting a paid SKD tryout without purchase when FREE_BETA_MODE is active', async () => {
    vi.mocked(db.tryout.findUnique).mockResolvedValueOnce({
      id: 'tryout-skd-paid',
      packageId: 'pkg-skd-paid',
      examType: 'SKD_CPNS',
      title: 'Simulasi SKD Berbayar',
      durationMinutes: 100,
      totalQuestions: 110,
      isActive: true,
    } as any);
    vi.mocked(db.package.findUnique).mockResolvedValueOnce({
      id: 'pkg-skd-paid',
      isFree: false,
      price: 29000,
      isActive: true,
    } as any);
    vi.mocked(db.examSession.create).mockResolvedValueOnce({
      id: 'session-free-beta',
      tryoutId: 'tryout-skd-paid',
      userId: 'user-1',
      status: 'IN_PROGRESS',
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/start', {
      method: 'POST',
      body: JSON.stringify({ tryoutId: 'tryout-skd-paid' }),
    });

    const res = await startSessionHandler(req);
    expect(res.status).toBe(201);
    expect(db.userPackage.findUnique).not.toHaveBeenCalled();
  });

  it('returns 403 when package is inactive even under FREE_BETA_MODE', async () => {
    vi.mocked(db.tryout.findUnique).mockResolvedValueOnce({
      id: 'tryout-skd-inactive-pkg',
      packageId: 'pkg-inactive',
      examType: 'SKD_CPNS',
      title: 'Simulasi Nonaktif',
      durationMinutes: 100,
      totalQuestions: 110,
      isActive: true,
    } as any);
    vi.mocked(db.package.findUnique).mockResolvedValueOnce({
      id: 'pkg-inactive',
      isFree: false,
      price: 29000,
      isActive: false,
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/start', {
      method: 'POST',
      body: JSON.stringify({ tryoutId: 'tryout-skd-inactive-pkg' }),
    });

    const res = await startSessionHandler(req);
    expect(res.status).toBe(403);
  });

  it('returns 403 when starting a hidden non-CPNS track under FOCUS_CPNS_ONLY', async () => {
    vi.mocked(db.tryout.findUnique).mockResolvedValueOnce({
      id: 'tryout-tbs-lpdp',
      examType: 'LPDP_TBS',
      title: 'TBS LPDP',
      durationMinutes: 60,
      totalQuestions: 40,
      isActive: true,
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/start', {
      method: 'POST',
      body: JSON.stringify({ tryoutId: 'tryout-tbs-lpdp' }),
    });

    const res = await startSessionHandler(req);
    expect(res.status).toBe(403);
    expect((await res.json()).error).toContain('SKD CPNS');
  });
});
