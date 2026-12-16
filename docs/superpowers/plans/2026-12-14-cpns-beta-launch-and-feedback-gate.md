# CPNS Beta Launch, Question Recalibration & Mandatory Feedback Gate Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prepare BedahSoal for a public free-beta share focused exclusively on SKD CPNS by recalibrating the uncalibrated question banks (eliminating option-length bias and raising difficulty), hiding non-CPNS exam tracks and price labels via reversible config flags, and enforcing a server-authoritative mandatory feedback gate before any exam score, review, dashboard metric, or leaderboard standing is revealed—even if the user closes the tab.

**Architecture:**
1. **Central Beta Focus Config (`src/lib/catalog-config.ts`):** Introduce `FOCUS_CPNS_ONLY` and `FREE_BETA_MODE` flags so non-CPNS tracks (`LPDP_TBS`, `UTBK_SNBT`, `MATH_OLYMPIAD`) and pricing/checkout UI/entitlement checks are cleanly hidden without deleting multi-exam seeds or payment infrastructure.
2. **Server-Enforced Feedback Gate (`ExamFeedback` + Score Redaction):** Add a 1-to-1 `ExamFeedback` model linked to `ExamSession`. Until `feedback` exists for a completed session, `POST /submit`, `GET /api/sessions/[sessionId]`, `GET /review`, `/dashboard`, `/api/user/history`, `/api/user/diagnostics`, and `/api/tryouts/[tryoutId]/leaderboard` strictly withhold scores, pass/fail status, and explanations—forcing users who close and reopen the app to submit feedback first.
3. **Question Bank Psychometric Recalibration:** Recalibrate `skd-cpns-medium-110` and `skd-cpns-2026-kemenpan-4` (the exact two packages previously completed with 222–225/225 TKP scores due to 100% longest-option bias) plus verbal/reasoning TIU items across SKD packages and `simulasi-tiu-60-mastery`, backed by strict `strictlyLongestIsBest` assertions in `tests/question-bank-integrity.test.ts`.

**Tech Stack:** Next.js 16 App Router, TypeScript, Prisma ORM (PostgreSQL), Vitest, Editorial Paper Design Tokens (`bg-paper`, `text-ink`, `border-ink`, `StampBadge`).

---

## File Structure & Responsibility Map

| Action | File | Responsibility |
| --- | --- | --- |
| Create | `src/lib/catalog-config.ts` | Reversible `FOCUS_CPNS_ONLY` and `FREE_BETA_MODE` flags + `ACTIVE_EXAM_TRACKS` helper |
| Modify | `prisma/schema.prisma` | Add `ExamFeedback` model linked 1-to-1 to `ExamSession` and `User` |
| Create | `src/app/api/sessions/[sessionId]/feedback/route.ts` | Authenticated `POST` endpoint validating ratings + suggestion and unlocking session results |
| Create | `src/components/exam/ExamFeedbackGate.tsx` | Editorial Paper feedback form (UX/flow rating, difficulty rating, actionable suggestion) shown instead of scores |
| Modify | `src/app/api/sessions/[sessionId]/submit/route.ts` | Redact `totalScore`, `subtestScores`, `isPassed` when `feedback` is missing (`requiresFeedback: true`) |
| Modify | `src/app/api/sessions/[sessionId]/route.ts` | On completed session fetch, redact scores and return `requiresFeedback: true` when `feedback` is missing |
| Modify | `src/app/api/sessions/[sessionId]/review/route.ts` | Return `403` with `requiresFeedback: true` if `feedback` is missing |
| Modify | `src/app/(exam)/exam/[sessionId]/page.tsx` | Render `<ExamFeedbackGate />` when `requiresFeedback === true` and unlock results immediately on submit |
| Modify | `src/app/(dashboard)/dashboard/page.tsx` | Redact un-feedbacked completed session scores/stats/diagnostics & compute real 14-day study rhythm |
| Modify | `src/components/dashboard/DashboardClient.tsx` | Show `BUTUH FEEDBACK` stamp & CTA for un-feedbacked sessions; render real 14-day rhythm; remove LPDP copy |
| Modify | `src/app/api/user/history/route.ts` | Redact scores/stats for completed sessions without feedback |
| Modify | `src/app/api/user/diagnostics/route.ts` | Restrict `ExamAnswer` diagnostics query to `feedback: { isNot: null }` |
| Modify | `src/app/api/tryouts/[tryoutId]/leaderboard/route.ts` | Exclude un-feedbacked sessions from leaderboard and `userStanding` score leak |
| Modify | `src/lib/packages.ts` | Filter active packages by `ACTIVE_EXAM_TRACKS` when `FOCUS_CPNS_ONLY` is true |
| Modify | `src/lib/catalog.ts` | Filter `CATEGORY_TABS` and `summarizeCatalogTracks` by `ACTIVE_EXAM_TRACKS` |
| Modify | `src/app/api/sessions/start/route.ts` | Bypass paid entitlement check when `FREE_BETA_MODE` is true; reject hidden tracks when `FOCUS_CPNS_ONLY` is true |
| Modify | `src/components/catalog/HomeTrackHub.tsx` | Show CPNS-only track/edition entry cards and hide price/checkout footer when `FREE_BETA_MODE` is true |
| Modify | `src/components/catalog/CategorizedCatalog.tsx` | Hide non-CPNS tabs, "Hanya Gratis" pill, price column/footer, and `Beli Paket` buttons |
| Modify | `src/app/page.tsx`, `src/app/katalog/page.tsx`, `src/app/layout.tsx` | Update hero, ticker, metadata, and catalog copy to CPNS-focused free beta |
| Create | `src/app/api/admin/feedback/route.ts` | `ADMIN`-only JSON endpoint to inspect submitted user feedback |
| Modify | `prisma/seeds/data-skd-medium-*.ts`, `prisma/seeds/data-skd2026-p4-*.ts`, `prisma/seeds/data-skd2026-p[1-3]-tiu.ts`, `data/bank_soal/bank_soal_tiu_60.csv` | Eliminate option-length bias & elevate question difficulty to BKN HOTS standard |
| Modify | `tests/question-bank-integrity.test.ts` | Enforce strict psychometric anti-bias guards across all 9 SKD packages (TWK, TIU, TKP) |
| Create/Modify | `tests/session-feedback.test.ts`, `tests/session-review.test.ts`, `tests/session-routes.test.ts`, `tests/session-lifecycle.test.ts`, `tests/user-history.test.ts`, `tests/home-track-hub.test.ts`, `tests/categorized-catalog.test.ts` | Complete TDD coverage for feedback gate, score redaction, free beta, and CPNS-only focus |

---

### Task 1: Add `ExamFeedback` Schema & Push Database Migration

**Files:**
- Modify: `prisma/schema.prisma:40-61,232-253`

- [ ] **Step 1: Add `ExamFeedback` model and relations in `prisma/schema.prisma`**

In `User` model (`prisma/schema.prisma:58`):
```prisma
  auditLogs     AuditLog[]
  examFeedbacks ExamFeedback[]
```

In `ExamSession` model (`prisma/schema.prisma:250`):
```prisma
  answers               ExamAnswer[]
  feedback              ExamFeedback?
```

Append at bottom of `prisma/schema.prisma`:
```prisma
model ExamFeedback {
  id               String      @id @default(cuid())
  examSessionId    String      @unique
  userId           String
  uiFlowRating     Int         // 1-5: Tampilan & alur aplikasi
  difficultyRating Int         // 1-5: Kesulitan soal (1=Terlalu Mudah .. 5=Terlalu Sulit)
  suggestion       String      @db.Text
  createdAt        DateTime    @default(now())

  examSession      ExamSession @relation(fields: [examSessionId], references: [id], onDelete: Cascade)
  user             User        @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("exam_feedbacks")
}
```

- [ ] **Step 2: Push schema and regenerate Prisma client**

Run: `npx prisma db push && npx prisma generate`
Expected: `Your database is now in sync with your Prisma schema.` and `Generated Prisma Client`.

- [ ] **Step 3: Commit schema change**

```bash
git add prisma/schema.prisma
git commit -m "feat(db): add ExamFeedback model linked 1-to-1 with ExamSession"
```

---

### Task 2: Central Beta Config (`FOCUS_CPNS_ONLY` & `FREE_BETA_MODE`)

**Files:**
- Create: `src/lib/catalog-config.ts`
- Modify: `src/lib/catalog.ts:33-98,227-243`
- Modify: `src/lib/packages.ts:5-45`
- Test: `tests/catalog-config.test.ts`

- [ ] **Step 1: Write failing test for `catalog-config.ts` and CPNS-focused `catalog.ts`**

Create `tests/catalog-config.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import {
  FOCUS_CPNS_ONLY,
  FREE_BETA_MODE,
  getActiveExamTracks,
  isTrackVisible,
} from '@/lib/catalog-config';
import { getVisibleCategoryTabs, summarizeCatalogTracks, type PackageData } from '@/lib/catalog';

describe('Catalog Focus & Free Beta Config', () => {
  it('enables CPNS-only focus and free beta mode', () => {
    expect(FOCUS_CPNS_ONLY).toBe(true);
    expect(FREE_BETA_MODE).toBe(true);
    expect(getActiveExamTracks()).toEqual(['SKD_CPNS']);
    expect(isTrackVisible('SKD_CPNS')).toBe(true);
    expect(isTrackVisible('LPDP_TBS')).toBe(false);
    expect(isTrackVisible('UTBK_SNBT')).toBe(false);
    expect(isTrackVisible('MATH_OLYMPIAD')).toBe(false);
  });

  it('filters visible category tabs and track summaries to active tracks', () => {
    const visibleTabs = getVisibleCategoryTabs();
    expect(visibleTabs.map((t) => t.key)).toEqual(['ALL', 'SKD_CPNS']);

    const samplePackages: PackageData[] = [
      {
        id: '1',
        title: 'SKD 1',
        slug: 'skd-cpns-2026-prediksi-1',
        description: 'Desc',
        examType: 'SKD_CPNS',
        price: 29000,
        promoPrice: 0,
        isFree: true,
        tryouts: [{ id: 't1', title: 'T1', durationMinutes: 100, totalQuestions: 110 }],
      },
      {
        id: '2',
        title: 'LPDP 1',
        slug: 'tbs-beasiswa-lpdp',
        description: 'Desc',
        examType: 'LPDP_TBS',
        price: 29000,
        promoPrice: null,
        isFree: false,
        tryouts: [{ id: 't2', title: 'T2', durationMinutes: 60, totalQuestions: 40 }],
      },
    ];

    const summaries = summarizeCatalogTracks(samplePackages);
    expect(summaries).toHaveLength(1);
    expect(summaries[0].meta.key).toBe('SKD_CPNS');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/catalog-config.test.ts`
Expected: FAIL because `src/lib/catalog-config.ts` does not exist.

- [ ] **Step 3: Create `src/lib/catalog-config.ts` and update `src/lib/catalog.ts` & `src/lib/packages.ts`**

Create `src/lib/catalog-config.ts`:
```ts
/**
 * Reversible launch toggles for the CPNS free-beta period.
 * Flip these flags to false when reopening multi-exam tracks or paid checkout.
 */
export const FOCUS_CPNS_ONLY = true;
export const FREE_BETA_MODE = true;

export const ALL_EXAM_TRACKS = [
  'SKD_CPNS',
  'LPDP_TBS',
  'UTBK_SNBT',
  'MATH_OLYMPIAD',
] as const;

export function getActiveExamTracks(): string[] {
  return FOCUS_CPNS_ONLY ? ['SKD_CPNS'] : [...ALL_EXAM_TRACKS];
}

export function isTrackVisible(examType: string): boolean {
  if (!FOCUS_CPNS_ONLY) return true;
  return examType === 'SKD_CPNS';
}
```

Update `src/lib/catalog.ts`:
Import `isTrackVisible` from `./catalog-config` and add `getVisibleCategoryTabs()`:
```ts
import { isTrackVisible } from './catalog-config';

export function getVisibleCategoryTabs(): CategoryTabMeta[] {
  return CATEGORY_TABS.filter((tab) => tab.key === 'ALL' || isTrackVisible(tab.key));
}
```
And in `summarizeCatalogTracks` (`src/lib/catalog.ts:227-243`):
```ts
export function summarizeCatalogTracks(packages: PackageData[]): TrackSummary[] {
  const grouped = groupPackagesByCategory(packages);
  return getVisibleCategoryTabs()
    .filter((tab) => tab.key !== 'ALL')
    .map((meta) => {
      const items = grouped[meta.key] || [];
      const totalQuestions = items.reduce(
        (sum, pkg) => sum + pkg.tryouts.reduce((tSum, t) => tSum + t.totalQuestions, 0),
        0
      );
      const hasFree = items.some((pkg) => pkg.isFree || (pkg.promoPrice ?? pkg.price) <= 0);
      return {
        meta,
        packageCount: items.length,
        totalQuestions,
        hasFree,
      };
    });
}
```

Update `src/lib/packages.ts:14-27`:
```ts
import { getActiveExamTracks } from '@/lib/catalog-config';
...
      db.package.findMany({
        where: {
          isActive: true,
          examType: { in: getActiveExamTracks() },
        },
        include: {
...
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/catalog-config.test.ts`
Expected: PASS (2 tests passed).

- [ ] **Step 5: Commit**

```bash
git add src/lib/catalog-config.ts src/lib/catalog.ts src/lib/packages.ts tests/catalog-config.test.ts
git commit -m "feat(catalog): add reversible CPNS-only focus and free-beta config flags"
```

---

### Task 3: Free Beta Entitlement & Hidden-Track Guard in `/api/sessions/start`

**Files:**
- Modify: `src/app/api/sessions/start/route.ts:64-93`
- Modify: `tests/session-lifecycle.test.ts`

- [ ] **Step 1: Write failing tests in `tests/session-lifecycle.test.ts`**

Add tests to `tests/session-lifecycle.test.ts` verifying:
1. Under `FREE_BETA_MODE`, a paid SKD package (`isFree: false, price: 29000`) starts WITHOUT requiring a `UserPackage` row.
2. Under `FOCUS_CPNS_ONLY`, starting a non-CPNS tryout (`examType: 'LPDP_TBS'`) returns `403`.

```ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/session-lifecycle.test.ts`
Expected: FAIL on the hidden non-CPNS track check (returns 201 instead of 403).

- [ ] **Step 3: Update `src/app/api/sessions/start/route.ts`**

Import `{ FREE_BETA_MODE, isTrackVisible } from '@/lib/catalog-config'`.
After `if (tryout.isActive === false)` (`line 46`):
```ts
    if (tryout.examType && !isTrackVisible(tryout.examType)) {
      return NextResponse.json(
        { error: 'Saat ini simulasi difokuskan khusus untuk jalur SKD CPNS.' },
        { status: 403 }
      );
    }
```
And in section 3 (`line 71`):
```ts
      if (pkg && pkg.isActive === false) {
        return NextResponse.json(
          { error: 'Paket ini tidak tersedia' },
          { status: 403 }
        );
      }

      if (!FREE_BETA_MODE && pkg && !pkg.isFree && pkg.price > 0) {
        const entitlement = await db.userPackage.findUnique({
          where: {
            userId_packageId: { userId, packageId: pkg.id },
          },
          select: { id: true },
        });

        if (!entitlement) {
          return NextResponse.json(
            { error: 'Paket belum dimiliki. Selesaikan pembayaran terlebih dahulu.' },
            { status: 403 }
          );
        }
      }
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/session-lifecycle.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/api/sessions/start/route.ts tests/session-lifecycle.test.ts
git commit -m "feat(sessions): honor FREE_BETA_MODE and FOCUS_CPNS_ONLY on session start"
```

---

### Task 4: Backend Feedback Gate (`POST /feedback` + Strict Score Redaction on `submit`, `GET session`, `review`)

**Files:**
- Create: `src/app/api/sessions/[sessionId]/feedback/route.ts`
- Modify: `src/app/api/sessions/[sessionId]/submit/route.ts:64-120,352-360`
- Modify: `src/app/api/sessions/[sessionId]/route.ts:21-108`
- Modify: `src/app/api/sessions/[sessionId]/review/route.ts:21-72`
- Create: `tests/session-feedback.test.ts`
- Modify: `tests/session-review.test.ts`
- Modify: `tests/session-routes.test.ts`

- [ ] **Step 1: Write failing tests in `tests/session-feedback.test.ts`, `tests/session-review.test.ts`, and `tests/session-routes.test.ts`**

Create `tests/session-feedback.test.ts`:
```ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST as postFeedbackHandler } from '@/app/api/sessions/[sessionId]/feedback/route';
import { GET as getSessionHandler } from '@/app/api/sessions/[sessionId]/route';
import { POST as submitHandler } from '@/app/api/sessions/[sessionId]/submit/route';
import { db } from '@/lib/db';
import { auth } from '@/auth';

vi.mock('@/auth', () => ({ auth: vi.fn() }));
vi.mock('@/lib/db', () => ({
  db: {
    examSession: { findUnique: vi.fn(), update: vi.fn() },
    examFeedback: { upsert: vi.fn() },
    examAnswer: { upsert: vi.fn() },
    $transaction: vi.fn(async (cb: any) => cb(db)),
  },
}));

describe('Mandatory Feedback Gate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(auth).mockResolvedValue({ user: { id: 'user-1' } } as any);
  });

  it('POST /submit redacts totalScore, subtestScores, and isPassed when feedback is absent', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-1',
      userId: 'user-1',
      status: 'IN_PROGRESS',
      deadline: new Date(Date.now() + 60_000),
      feedback: null,
      answers: [],
      tryout: {
        examType: 'SKD_CPNS',
        passingGradeProfile: { minTWK: 65, minTIU: 80, minTKP: 166 },
        questions: [],
      },
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/sess-1/submit', {
      method: 'POST',
      body: JSON.stringify({ answers: {} }),
    });
    const res = await submitHandler(req, { params: Promise.resolve({ sessionId: 'sess-1' }) });
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.requiresFeedback).toBe(true);
    expect(body.totalScore).toBeUndefined();
    expect(body.subtestScores).toBeUndefined();
    expect(body.isPassed).toBeUndefined();
  });

  it('GET /api/sessions/[sessionId] redacts completed session scores when feedback is missing', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done',
      userId: 'user-1',
      tryoutId: 'tryout-1',
      status: 'COMPLETED',
      totalScore: 410,
      subtestScores: { TWK: 110, TIU: 130, TKP: 170 },
      isPassed: true,
      feedback: null,
      tryout: { title: 'SKD 2026', questions: [] },
      answers: [],
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/sess-done');
    const res = await getSessionHandler(req, { params: Promise.resolve({ sessionId: 'sess-done' }) });
    const body = await res.json();

    expect(res.status).toBe(403);
    expect(body.isCompleted).toBe(true);
    expect(body.requiresFeedback).toBe(true);
    expect(body.totalScore).toBeUndefined();
    expect(body.subtestScores).toBeUndefined();
  });

  it('POST /feedback validates ratings and suggestion, saves feedback, and unlocks scores', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done',
      userId: 'user-1',
      status: 'COMPLETED',
      totalScore: 410,
      subtestScores: { TWK: 110, TIU: 130, TKP: 170 },
      isPassed: true,
      submittedAt: new Date('2026-12-14T10:00:00Z'),
    } as any);

    vi.mocked(db.examFeedback.upsert).mockResolvedValueOnce({ id: 'fb-1' } as any);

    const badReq = new NextRequest('http://localhost:3000/api/sessions/sess-done/feedback', {
      method: 'POST',
      body: JSON.stringify({ uiFlowRating: 5, difficultyRating: 4, suggestion: 'ok' }),
    });
    const badRes = await postFeedbackHandler(badReq, {
      params: Promise.resolve({ sessionId: 'sess-done' }),
    });
    expect(badRes.status).toBe(400);

    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'sess-done',
      userId: 'user-1',
      status: 'COMPLETED',
      totalScore: 410,
      subtestScores: { TWK: 110, TIU: 130, TKP: 170 },
      isPassed: true,
      submittedAt: new Date('2026-12-14T10:00:00Z'),
    } as any);

    const okReq = new NextRequest('http://localhost:3000/api/sessions/sess-done/feedback', {
      method: 'POST',
      body: JSON.stringify({
        uiFlowRating: 5,
        difficultyRating: 4,
        suggestion: 'Tampilan nyaman, soal figural cukup menantang.',
      }),
    });
    const okRes = await postFeedbackHandler(okReq, {
      params: Promise.resolve({ sessionId: 'sess-done' }),
    });
    const okBody = await okRes.json();

    expect(okRes.status).toBe(200);
    expect(okBody.success).toBe(true);
    expect(okBody.totalScore).toBe(410);
    expect(okBody.subtestScores).toEqual({ TWK: 110, TIU: 130, TKP: 170 });
    expect(okBody.isPassed).toBe(true);
  });
});
```

Update `tests/session-review.test.ts` so existing COMPLETED review test includes `feedback: { id: 'fb-1' }`, AND add a test:
```ts
  it('should return 403 with requiresFeedback when COMPLETED session has no feedback yet', async () => {
    vi.mocked(db.examSession.findUnique).mockResolvedValueOnce({
      id: 'done-no-feedback',
      userId: 'user-1',
      status: 'COMPLETED',
      feedback: null,
    } as any);

    const req = new NextRequest('http://localhost:3000/api/sessions/done-no-feedback/review');
    const res = await getReviewHandler(req, {
      params: Promise.resolve({ sessionId: 'done-no-feedback' }),
    });

    expect(res.status).toBe(403);
    const body = await res.json();
    expect(body.requiresFeedback).toBe(true);
  });
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/session-feedback.test.ts tests/session-review.test.ts`
Expected: FAIL because `/feedback` route doesn't exist and `/submit`, `/[sessionId]`, `/review` don't check `feedback`.

- [ ] **Step 3: Implement `POST /api/sessions/[sessionId]/feedback` and score redaction guards**

Create `src/app/api/sessions/[sessionId]/feedback/route.ts`:
```ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';
import { canAccessSession } from '@/lib/session-access';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const { sessionId } = await params;
    if (!sessionId) {
      return NextResponse.json({ error: 'ID sesi ujian diperlukan' }, { status: 400 });
    }

    let body: Record<string, unknown> = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Format body request tidak valid' }, { status: 400 });
    }

    const uiFlowRating = Number(body.uiFlowRating);
    const difficultyRating = Number(body.difficultyRating);
    const suggestion = typeof body.suggestion === 'string' ? body.suggestion.trim() : '';

    if (!Number.isInteger(uiFlowRating) || uiFlowRating < 1 || uiFlowRating > 5) {
      return NextResponse.json(
        { error: 'Penilaian tampilan & alur aplikasi wajib diisi (skala 1–5).' },
        { status: 400 }
      );
    }

    if (!Number.isInteger(difficultyRating) || difficultyRating < 1 || difficultyRating > 5) {
      return NextResponse.json(
        { error: 'Penilaian tingkat kesulitan soal wajib diisi (skala 1–5).' },
        { status: 400 }
      );
    }

    if (suggestion.length < 10) {
      return NextResponse.json(
        { error: 'Mohon tulis saran atau masukan minimal 10 karakter sebelum melihat hasil.' },
        { status: 400 }
      );
    }

    const session = await db.examSession.findUnique({
      where: { id: sessionId },
      select: {
        id: true,
        userId: true,
        status: true,
        totalScore: true,
        subtestScores: true,
        isPassed: true,
        submittedAt: true,
      },
    });

    if (!session) {
      return NextResponse.json({ error: 'Sesi ujian tidak ditemukan' }, { status: 404 });
    }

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

    if (!canAccessSession(session.userId, authenticatedUserId)) {
      return NextResponse.json({ error: 'Akses ditolak' }, { status: 403 });
    }

    if (session.status !== 'COMPLETED') {
      return NextResponse.json(
        { error: 'Feedback hanya dapat dikirim setelah ujian diselesaikan.' },
        { status: 403 }
      );
    }

    await db.examFeedback.upsert({
      where: { examSessionId: session.id },
      update: {
        uiFlowRating,
        difficultyRating,
        suggestion: suggestion.slice(0, 2000),
      },
      create: {
        examSessionId: session.id,
        userId: authenticatedUserId,
        uiFlowRating,
        difficultyRating,
        suggestion: suggestion.slice(0, 2000),
      },
    });

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      requiresFeedback: false,
      totalScore: session.totalScore,
      subtestScores: session.subtestScores,
      isPassed: session.isPassed,
      submittedAt: session.submittedAt?.toISOString() ?? null,
    });
  } catch (error) {
    console.error('Error saving exam feedback:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat menyimpan feedback.' },
      { status: 500 }
    );
  }
}
```

Update `src/app/api/sessions/[sessionId]/submit/route.ts`:
- Include `feedback: { select: { id: true } }` in `findUnique`.
- In `if (session.status === 'COMPLETED')`:
  ```ts
    if (session.status === 'COMPLETED') {
      const hasFeedback = Boolean(session.feedback);
      if (!hasFeedback) {
        return NextResponse.json({
          success: true,
          message: 'Sesi ujian telah diselesaikan sebelumnya',
          sessionId: session.id,
          requiresFeedback: true,
          submittedAt: session.submittedAt,
        });
      }
      return NextResponse.json({
        success: true,
        message: 'Sesi ujian telah diselesaikan sebelumnya',
        sessionId: session.id,
        requiresFeedback: false,
        totalScore: session.totalScore,
        subtestScores: session.subtestScores,
        isPassed: session.isPassed,
        submittedAt: session.submittedAt,
      });
    }
  ```
- At the end of `POST /submit` (`lines 352-359`):
  ```ts
    const hasFeedback = Boolean(session.feedback);
    if (!hasFeedback) {
      return NextResponse.json({
        success: true,
        sessionId: session.id,
        requiresFeedback: true,
        submittedAt: now.toISOString(),
      });
    }

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      requiresFeedback: false,
      totalScore: safeTotalScore,
      subtestScores: safeSubtestScores,
      isPassed: scoreResult.isPassed ?? false,
      submittedAt: now.toISOString(),
    });
  ```

Update `src/app/api/sessions/[sessionId]/route.ts`:
- Include `feedback: { select: { id: true } }` in `findUnique`.
- In `if (session.status === 'COMPLETED')`:
  ```ts
    if (session.status === 'COMPLETED') {
      const hasFeedback = Boolean(session.feedback);
      return NextResponse.json(
        {
          error: 'Sesi ujian ini telah selesai dikerjakan',
          status: session.status,
          isCompleted: true,
          requiresFeedback: !hasFeedback,
          ...(hasFeedback
            ? {
                totalScore: session.totalScore,
                subtestScores: session.subtestScores,
                isPassed: session.isPassed,
              }
            : {}),
          tryoutId: session.tryoutId,
          title: session.tryout?.title,
        },
        { status: 403 }
      );
    }
  ```

Update `src/app/api/sessions/[sessionId]/review/route.ts`:
- Include `feedback: { select: { id: true } }` in `findUnique`.
- Right after `if (session.status !== 'COMPLETED')`:
  ```ts
    if (!session.feedback) {
      return NextResponse.json(
        {
          error: 'Isi feedback singkat terlebih dahulu untuk membuka hasil dan pembahasan.',
          requiresFeedback: true,
        },
        { status: 403 }
      );
    }
  ```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run tests/session-feedback.test.ts tests/session-review.test.ts tests/session-routes.test.ts`
Expected: PASS (update any mock fixtures in `tests/session-routes.test.ts` that assert `totalScore` on `submit` to either include `feedback: { id: 'fb' }` or assert `requiresFeedback: true`).

- [ ] **Step 5: Commit**

```bash
git add src/app/api/sessions/ tests/session-feedback.test.ts tests/session-review.test.ts tests/session-routes.test.ts
git commit -m "feat(api): enforce ExamFeedback gate across submit, session fetch, and review endpoints"
```

---

### Task 5: Frontend `<ExamFeedbackGate />` & Exam Player Integration

**Files:**
- Create: `src/components/exam/ExamFeedbackGate.tsx`
- Modify: `src/app/(exam)/exam/[sessionId]/page.tsx:75-95,152-166,362-394,465-570`
- Test: `tests/exam-feedback-gate.test.ts`

- [ ] **Step 1: Write failing render test `tests/exam-feedback-gate.test.ts`**

```ts
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ExamFeedbackGate } from '@/components/exam/ExamFeedbackGate';

describe('ExamFeedbackGate UI', () => {
  it('renders rating inputs for UI/flow, question difficulty, suggestion box, and editorial tokens', () => {
    const html = renderToStaticMarkup(
      React.createElement(ExamFeedbackGate, {
        sessionId: 'sess-1',
        tryoutTitle: 'SKD CPNS 2026 Paket 4',
        onFeedbackSubmitted: vi.fn(),
      })
    );

    expect(html).toContain('Tampilan');
    expect(html).toContain('Kesulitan Soal');
    expect(html).toContain('Saran');
    expect(html).toContain('Buka Hasil &amp; Nilai');
    expect(html).not.toContain('dark:');
    expect(html).not.toMatch(/rounded-(xl|2xl|3xl)/);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/exam-feedback-gate.test.ts`
Expected: FAIL because `ExamFeedbackGate.tsx` does not exist.

- [ ] **Step 3: Create `src/components/exam/ExamFeedbackGate.tsx` and wire into `src/app/(exam)/exam/[sessionId]/page.tsx`**

Create `src/components/exam/ExamFeedbackGate.tsx`:
```tsx
'use client';

import React, { useState } from 'react';
import { Loader2, Lock, Send } from 'lucide-react';
import { StampBadge } from '@/components/ui/StampBadge';

export interface UnlockedExamResult {
  totalScore: number;
  subtestScores?: Record<string, number>;
  isPassed?: boolean;
  submittedAt?: string;
}

interface ExamFeedbackGateProps {
  sessionId: string;
  tryoutTitle?: string;
  onFeedbackSubmitted: (result: UnlockedExamResult) => void;
}

const UI_FLOW_LABELS = [
  { value: 1, label: '1 · Membingungkan' },
  { value: 2, label: '2 · Kurang Nyaman' },
  { value: 3, label: '3 · Cukup Baik' },
  { value: 4, label: '4 · Nyaman' },
  { value: 5, label: '5 · Sangat Baik' },
];

const DIFFICULTY_LABELS = [
  { value: 1, label: '1 · Terlalu Mudah' },
  { value: 2, label: '2 · Mudah' },
  { value: 3, label: '3 · Pas Standar BKN' },
  { value: 4, label: '4 · Sulit (HOTS)' },
  { value: 5, label: '5 · Terlalu Sulit' },
];

export function ExamFeedbackGate({
  sessionId,
  tryoutTitle,
  onFeedbackSubmitted,
}: ExamFeedbackGateProps) {
  const [uiFlowRating, setUiFlowRating] = useState<number>(0);
  const [difficultyRating, setDifficultyRating] = useState<number>(0);
  const [suggestion, setSuggestion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (uiFlowRating < 1 || uiFlowRating > 5) {
      setError('Pilih penilaian tampilan & alur aplikasi terlebih dahulu (1–5).');
      return;
    }
    if (difficultyRating < 1 || difficultyRating > 5) {
      setError('Pilih penilaian tingkat kesulitan soal terlebih dahulu (1–5).');
      return;
    }
    if (suggestion.trim().length < 10) {
      setError('Mohon isi saran/masukan minimal 10 karakter agar kami bisa memperbaiki platform.');
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(`/api/sessions/${sessionId}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uiFlowRating,
          difficultyRating,
          suggestion: suggestion.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal mengirim feedback');
      }

      onFeedbackSubmitted({
        totalScore: data.totalScore ?? 0,
        subtestScores: data.subtestScores,
        isPassed: data.isPassed,
        submittedAt: data.submittedAt,
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim feedback');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen justify-center bg-paper px-4 py-8 sm:py-12">
      <div className="h-fit w-full max-w-2xl border border-ink bg-white p-6 shadow-paper-lg sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line-strong pb-6">
          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-red-stamp">
              Langkah Terakhir · Buka Hasil Ujian
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Jawaban Tersimpan!
            </h2>
            <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-ink-2">
              {tryoutTitle ? `${tryoutTitle} sudah selesai dinilai server. ` : ''}
              Bantu kami berkembang selama masa uji coba gratis: isi feedback singkat di bawah ini untuk membuka{' '}
              <strong className="text-ink">skor akhir, status passing grade, dan pembahasan lengkap</strong>.
            </p>
          </div>
          <StampBadge label="TERKUNCI" variant="amber" rotate={-3} />
        </div>

        <div className="mt-5 flex items-center gap-2.5 border border-line bg-paper-2 px-4 py-3 font-mono text-[10.5px] text-ink-2">
          <Lock className="h-4 w-4 shrink-0 text-red-stamp" aria-hidden="true" />
          <span>Hasil ujian akan tetap terkunci sampai feedback sesi ini dikirimkan.</span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* 1. Tampilan & Flow Aplikasi */}
          <fieldset className="space-y-2.5">
            <legend className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink">
              1. Bagaimana Tampilan &amp; Alur Pengerjaan Aplikasi?
            </legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
              {UI_FLOW_LABELS.map((item) => {
                const active = uiFlowRating === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setUiFlowRating(item.value)}
                    aria-pressed={active}
                    className={`border px-2.5 py-2.5 text-left sm:text-center font-mono text-[10px] font-semibold transition cursor-pointer ${
                      active
                        ? 'border-ink bg-ink text-paper shadow-[2px_2px_0px_#c4402a]'
                        : 'border-line-strong bg-paper text-ink-2 hover:border-ink hover:bg-paper-2'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Kesulitan Soal */}
          <fieldset className="space-y-2.5">
            <legend className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink">
              2. Bagaimana Tingkat Kesulitan Soal Dibanding Ekspektasi CPNS?
            </legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
              {DIFFICULTY_LABELS.map((item) => {
                const active = difficultyRating === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setDifficultyRating(item.value)}
                    aria-pressed={active}
                    className={`border px-2.5 py-2.5 text-left sm:text-center font-mono text-[10px] font-semibold transition cursor-pointer ${
                      active
                        ? 'border-ink bg-ink text-paper shadow-[2px_2px_0px_#c4402a]'
                        : 'border-line-strong bg-paper text-ink-2 hover:border-ink hover:bg-paper-2'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Saran & Masukan */}
          <div className="space-y-2">
            <label
              htmlFor="feedback-suggestion"
              className="block font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink"
            >
              3. Saran Perbaikan (Tampilan, Alur, Bug, atau Kualitas Soal)
            </label>
            <textarea
              id="feedback-suggestion"
              rows={4}
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              placeholder="Contoh: Navigasi soal nyaman di HP, tapi soal TIU nomor tertentu terasa kurang jelas gambarnya / waktu terlalu mepet..."
              className="w-full border border-ink bg-paper p-3.5 font-sans text-xs sm:text-sm text-ink placeholder:text-ink-3 focus:outline-none focus:ring-2 focus:ring-ink/20"
            />
            <div className="flex justify-between font-mono text-[9.5px] text-ink-3">
              <span>Minimal 10 karakter</span>
              <span>{suggestion.trim().length} karakter</span>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="border border-red-stamp bg-red-stamp/10 p-3 font-mono text-[10.5px] text-red-stamp"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 border border-ink bg-ink px-6 font-mono text-xs font-bold uppercase tracking-[0.12em] text-paper shadow-paper transition hover:bg-red-stamp hover:border-red-stamp disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Kirim Feedback &amp; Buka Hasil &amp; Nilai</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default ExamFeedbackGate;
```

Wire into `src/app/(exam)/exam/[sessionId]/page.tsx`:
- Add state `const [requiresFeedback, setRequiresFeedback] = useState(false);` and `const [completedTitle, setCompletedTitle] = useState<string | undefined>(undefined);`.
- In `loadExamSession`: when `data.isCompleted`:
  ```ts
  setSessionTryoutId(data.tryoutId || null);
  setCompletedTitle(data.title);
  setIsSubmitted(true);
  if (data.requiresFeedback) {
    setRequiresFeedback(true);
    setSubmitResult(null);
  } else {
    setRequiresFeedback(false);
    setSubmitResult({
      totalScore: data.totalScore ?? 0,
      subtestScores: data.subtestScores,
      isPassed: data.isPassed,
    });
  }
  setIsLoading(false);
  return;
  ```
- In `handleSubmitExam`:
  ```ts
  setIsSubmitted(true);
  if (data.requiresFeedback) {
    setRequiresFeedback(true);
    setSubmitResult(null);
  } else {
    setRequiresFeedback(false);
    setSubmitResult(data);
  }
  ```
- Before `if (isSubmitted && submitResult)`:
  ```tsx
  if (isSubmitted && requiresFeedback) {
    return (
      <ExamFeedbackGate
        sessionId={sessionId}
        tryoutTitle={completedTitle || examMeta?.title}
        onFeedbackSubmitted={(unlocked) => {
          setSubmitResult(unlocked);
          setRequiresFeedback(false);
        }}
      />
    );
  }
  ```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/exam-feedback-gate.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/exam/ExamFeedbackGate.tsx src/app/\(exam\)/exam/\[sessionId\]/page.tsx tests/exam-feedback-gate.test.ts
git commit -m "feat(ui): render mandatory ExamFeedbackGate before unlocking exam scores"
```

---

### Task 6: Enforce Feedback Gate in Dashboard, History, Diagnostics & Leaderboard + Fix Fake Heatmap

**Files:**
- Modify: `src/app/(dashboard)/dashboard/page.tsx`
- Modify: `src/components/dashboard/DashboardClient.tsx`
- Modify: `src/app/api/user/history/route.ts`
- Modify: `src/app/api/user/diagnostics/route.ts`
- Modify: `src/app/api/tryouts/[tryoutId]/leaderboard/route.ts`
- Modify: `tests/user-history.test.ts`
- Modify: `tests/leaderboard.test.ts`

- [ ] **Step 1: Write failing tests in `tests/user-history.test.ts`**

Add a test verifying that a `COMPLETED` session with `feedback: null` returns `hasFeedback: false` and `totalScore: null`, `isPassed: null`, `subtestScores: null`, and is excluded from `stats` (`passed`, `averageScore`, `highestScore`).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/user-history.test.ts`
Expected: FAIL because `history/route.ts` currently returns `totalScore` without checking `feedback`.

- [ ] **Step 3: Update Dashboard, History, Diagnostics & Leaderboard**

1. `src/app/(dashboard)/dashboard/page.tsx`:
   - Include `feedback: { select: { id: true } }` in `db.examSession.findMany`.
   - In `db.examAnswer.findMany`, filter `examSession: { userId, status: 'COMPLETED', feedback: { isNot: null } }`.
   - Partition `unlockedSessions = sessions.filter((s) => s.status === 'COMPLETED' && Boolean(s.feedback))`.
   - Compute `stats` (`passed`, `averageScore`, `highestScore`) using `unlockedSessions` only! (`completed` = `completedSessions.length`, or track `unlockedCount`).
   - Map `serializedSessions`:
     ```ts
     const hasFeedback = Boolean(s.feedback);
     return {
       ...s,
       hasFeedback,
       totalScore: s.status === 'COMPLETED' && !hasFeedback ? null : s.totalScore,
       subtestScores: s.status === 'COMPLETED' && !hasFeedback ? null : s.subtestScores,
       isPassed: s.status === 'COMPLETED' && !hasFeedback ? false : s.isPassed,
       startedAt: s.startedAt.toISOString(),
       finishedAt: s.submittedAt ? s.submittedAt.toISOString() : null,
     };
     ```
   - Compute real 14-day study rhythm array (`rhythmDays: number[]` of length 14 counting sessions started on each of the last 14 days) and pass to `<DashboardClient rhythmDays={rhythmDays} ... />` — replacing the hardcoded `[2, 3, 1, 4, ...]` array!

2. `src/components/dashboard/DashboardClient.tsx`:
   - Add `hasFeedback?: boolean;` and `totalScore: number | null;` to `SessionItem`, plus `rhythmDays?: number[];` prop.
   - For a `COMPLETED` session where `session.hasFeedback === false`:
     - Status column: `<StampBadge label="BUTUH FEEDBACK" variant="amber" rotate={0} />`
     - Score column: `Terkunci` (muted mono label, no score number!)
     - Action column: hide Leaderboard button for that locked session and render `<Link href={`/exam/${session.id}`}>Isi Feedback &rarr;</Link>`.
   - Replace hardcoded heatmap `[2, 3, 1, 4, ...]` in Panel 2 with `rhythmDays` (defaulting to 14 zeros if empty) and show accurate session summary text (`sessions.length === 0 ? 'Belum ada aktivitas tryout dalam 14 hari terakhir' : ...`).
   - Update Panel 3 copy (`SKD CPNS & TBS LPDP` -> `SKD CPNS 2026`).

3. `src/app/api/user/history/route.ts` & `src/app/api/user/diagnostics/route.ts`:
   - Apply the exact same `feedback` inclusion/redaction in `history/route.ts` and `feedback: { isNot: null }` filter in `diagnostics/route.ts`.

4. `src/app/api/tryouts/[tryoutId]/leaderboard/route.ts`:
   - Add `feedback: { isNot: null }` to `completedSessions` `where` clause so a user cannot peek at their un-feedbacked score via the leaderboard!

- [ ] **Step 4: Run tests**

Run: `npx vitest run tests/user-history.test.ts tests/leaderboard.test.ts tests/dashboard-client-diagnostics.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/\(dashboard\)/dashboard/page.tsx src/components/dashboard/DashboardClient.tsx src/app/api/user/ src/app/api/tryouts/ tests/user-history.test.ts
git commit -m "feat(dashboard): enforce feedback gate on rapor/diagnostics/leaderboard and compute real 14-day rhythm"
```

---

### Task 7: Admin Feedback Inspection Endpoint

**Files:**
- Create: `src/app/api/admin/feedback/route.ts`
- Test: `tests/admin-feedback.test.ts`

- [ ] **Step 1: Write failing test `tests/admin-feedback.test.ts`**

Test that `GET /api/admin/feedback` returns `401` when unauthenticated, `403` when `role !== 'ADMIN'`, and `200` with aggregated averages + feedback entries when `role === 'ADMIN'`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/admin-feedback.test.ts`
Expected: FAIL because route does not exist.

- [ ] **Step 3: Implement `src/app/api/admin/feedback/route.ts`**

Require `auth()` + `session.user.role === 'ADMIN'` (query `db.user.findUnique` role check), return `{ total, avgUiFlowRating, avgDifficultyRating, items }`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/admin-feedback.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/api/admin/feedback/route.ts tests/admin-feedback.test.ts
git commit -m "feat(admin): add ADMIN-protected endpoint to inspect beta feedback"
```

---

### Task 8: Hide Non-CPNS Tracks & Price Labels Across Homepage & Catalog UI

**Files:**
- Modify: `src/components/catalog/HomeTrackHub.tsx`
- Modify: `src/components/catalog/CategorizedCatalog.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/katalog/page.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `tests/home-track-hub.test.ts`
- Modify: `tests/categorized-catalog.test.ts`

- [ ] **Step 1: Update tests in `tests/home-track-hub.test.ts` and `tests/categorized-catalog.test.ts` first (TDD)**

Verify:
- When `FOCUS_CPNS_ONLY` is true:
  - `HomeTrackHub` does NOT render `/katalog?track=LPDP_TBS`, `/katalog?track=UTBK_SNBT`, or `/katalog?track=MATH_OLYMPIAD`; instead renders CPNS edition entry cards (`/katalog?track=SKD_CPNS&edition=2026`, `/katalog?track=SKD_CPNS&edition=CLASSIC`, `/katalog?track=SKD_CPNS&edition=DRILL`).
  - `CategorizedCatalog` hides non-CPNS category tabs (`02: TBS LPDP`, `03: UTBK-SNBT`, `04: OLIMPIADE`).
- When `FREE_BETA_MODE` is true:
  - Neither `HomeTrackHub` nor `CategorizedCatalog` renders `Biaya Akses`, `Rp `, `Beli Paket`, or `Hanya Gratis`; all packages show `Mulai Ujian` directly!

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/home-track-hub.test.ts tests/categorized-catalog.test.ts`
Expected: FAIL on assertions expecting CPNS-only links and absent price labels.

- [ ] **Step 3: Implement UI updates**

1. `src/components/catalog/HomeTrackHub.tsx`:
   - Import `FOCUS_CPNS_ONLY, FREE_BETA_MODE` from `@/lib/catalog-config`.
   - When `FOCUS_CPNS_ONLY`: render 3 CPNS edition cards (`Format 2026 KepmenPANRB`, `Simulasi Penuh 110 Butir`, `Drill Intensif TIU`) linking to `/katalog?track=SKD_CPNS&edition=2026`, `/katalog?track=SKD_CPNS&edition=CLASSIC`, `/katalog?track=SKD_CPNS&edition=DRILL` with accurate counts computed from `packages`.
   - When `FREE_BETA_MODE`: hide `"Biaya Akses"` / `"Rp ..."` / `"Beli Paket"` / `CheckoutModal`, treat `isOwned = true` for all active packages, and display `StampBadge label="BETA GRATIS" variant="green"`.
2. `src/components/catalog/CategorizedCatalog.tsx`:
   - Import `FREE_BETA_MODE, FOCUS_CPNS_ONLY` from `@/lib/catalog-config` and `getVisibleCategoryTabs` from `@/lib/catalog`.
   - Filter tabs with `getVisibleCategoryTabs()`; if `FOCUS_CPNS_ONLY`, hide the redundant `ALL` vs `SKD_CPNS` clutter or keep `00: SEMUA PAKET` + `01: SKD CPNS` cleanly without LPDP/UTBK/OSN, and update header subtitle & search placeholder to CPNS-specific text.
   - When `FREE_BETA_MODE`: hide `"Hanya Gratis"` toggle, hide `"Biaya"` column in ledger table, hide `"Biaya Akses"` + `Rp ...` block in card footer, always render `<StartExamButton ... label="Mulai Ujian" />`, and render `StampBadge label="GRATIS BETA" variant="green"`.
3. `src/app/page.tsx`, `src/app/katalog/page.tsx`, `src/app/layout.tsx`:
   - Update `TICKER_ITEMS`, eyebrow (`Simulasi CBT · SKD CPNS 2026`), subtitle, CTA copy (`tryout-skd-2026-prediksi-1` description matching 110-question SKD), `"Akses Terbuka Selama Beta · Gratis"` badge (replacing `"Masa Akses Selamanya per Paket"`), and `VALID_TRACKS` in `katalog/page.tsx` (`FOCUS_CPNS_ONLY ? new Set(['ALL', 'SKD_CPNS']) : ...`).

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run tests/home-track-hub.test.ts tests/categorized-catalog.test.ts tests/editorial-hero.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/catalog/ src/app/page.tsx src/app/katalog/page.tsx src/app/layout.tsx tests/home-track-hub.test.ts tests/categorized-catalog.test.ts
git commit -m "feat(ui): focus catalog on SKD CPNS and hide price labels for free beta"
```

---

### Task 9: Recalibrate Uncalibrated Question Banks (`skd-cpns-medium-110`, `skd-cpns-2026-kemenpan-4`) & TIU Difficulty / Length-Bias

**Files:**
- Modify: `tests/question-bank-integrity.test.ts:440-486`
- Modify: `prisma/seeds/data-skd-medium-twk.ts` (30 questions)
- Modify: `prisma/seeds/data-skd-medium-tkp.ts` (45 questions)
- Modify: `prisma/seeds/data-skd-medium-tiu.ts` (35 questions — raise difficulty & balance option lengths)
- Modify: `prisma/seeds/data-skd2026-p4-twk.ts` (30 questions)
- Modify: `prisma/seeds/data-skd2026-p4-tkp.ts` (45 questions)
- Modify: `prisma/seeds/data-skd2026-p4-tiu.ts` (verbal/inductive/syllogism option lengths)
- Modify: `prisma/seeds/data-skd2026-p1-tiu.ts`, `prisma/seeds/data-skd2026-p2-tiu.ts`, `prisma/seeds/data-skd2026-p3-tiu.ts` (trim longest-option bias on verbal/reasoning TIU)
- Modify: `data/bank_soal/bank_soal_tiu_60.csv` (upgrade Q1–10 basic analogies & balance verbal lengths)

- [ ] **Step 1: Expand Psychometric Anti-Bias Guards in `tests/question-bank-integrity.test.ts`**

Update Section 10 (`lines 440-485`) to test **ALL 8 full SKD packages** (adding `skd-cpns-2026-kemenpan-4` and `skd-cpns-medium-110`) with **strict** length check (`bestLen > max(otherLens)`):
- `TWK`: `strictlyLongestBest <= 7` (out of 30)
- `TKP`: `strictlyLongestBest <= 11` (out of 45)
- `TIU`: `strictlyLongestBest <= 6` (out of 35)
- Plus check `simulasi-tiu-60-mastery`: `strictlyLongestBest <= 10` (out of 60)

- [ ] **Step 2: Run integrity test to verify current failures**

Run: `npx vitest run tests/question-bank-integrity.test.ts`
Expected: FAIL on `skd-cpns-2026-kemenpan-4` (28 TWK, 45 TKP) and `skd-cpns-medium-110` (28 TWK, 45 TKP) and TIU items > 6.

- [ ] **Step 3: Recalibrate TWK, TKP, and TIU seed files**

Apply the exact BKN HOTS calibration standard established in `data-skd2026-p3-twk.ts` & `data-skd2026-p3-tkp.ts`:
1. **`data-skd-medium-twk.ts` & `data-skd2026-p4-twk.ts`**:
   - Rewrite options A–E so every option has comparable length (typically 80–115 chars; correct option is NOT systematically the longest).
   - Replace cartoonish/obviously wrong distractors with plausible constitutional, administrative, or historical near-misses.
   - Deepen stems into multi-factor analytical scenarios (raise difficulty from recall/obvious to BKN HOTS).
2. **`data-skd-medium-tkp.ts` & `data-skd2026-p4-tkp.ts`**:
   - Eliminate the "double-length 5-point option" cue (currently 189–237 chars vs 94–114 chars). Keep all 5 options A–E within a tight length band (~85–120 chars each).
   - Ensure options scored 4 and 3 represent genuinely attractive competing public-service priorities (e.g., speed vs procedural accuracy, empathy vs privacy) so testers must read carefully rather than picking the longest feel-good sentence.
3. **`data-skd-medium-tiu.ts`, `data-skd2026-p4-tiu.ts`, `data-skd2026-p[1-3]-tiu.ts`, and `data/bank_soal/bank_soal_tiu_60.csv`**:
   - Balance option lengths on all `Penalaran Induktif`, `Silogisme`, and `Penalaran Analitis` items so `strictlyLongestIsBest <= 6/35`.
   - Upgrade `data-skd-medium-tiu.ts` verbal & analytical items to multi-premise constraints and harder quantitative word problems; upgrade Q1–10 of `bank_soal_tiu_60.csv` from trivial analogies (`HAUS : AIR`) to BKN-level contextual analogies.

- [ ] **Step 4: Re-seed local database and run full integrity test**

Run: `npx prisma db seed && npx vitest run tests/question-bank-integrity.test.ts`
Expected: Seeding succeeds with 0 uniqueness/rubric errors; all integrity and anti-bias assertions PASS.

- [ ] **Step 5: Commit**

```bash
git add prisma/seeds/ data/bank_soal/bank_soal_tiu_60.csv tests/question-bank-integrity.test.ts
git commit -m "feat(seeds): recalibrate medium & kemenpan-4 SKD banks and TIU to eliminate length bias and raise HOTS difficulty"
```

---

### Task 10: Full 4-Gate Verification & Production Deploy Checklist

**Files:**
- Verify entire repository

- [ ] **Step 1: Gate 1 — TypeScript typecheck**

Run: `npx tsc --noEmit`
Expected: Exit 0, zero TypeScript errors.

- [ ] **Step 2: Gate 2 — Full Vitest suite**

Run: `npm test`
Expected: All test files and assertions PASS (0 skipped, 0 failed).

- [ ] **Step 3: Gate 3 — Production build**

Run: `npm run build`
Expected: Clean Next.js production build with zero errors.

- [ ] **Step 4: Gate 4 — Database sync, deploy, and live health verification**

Run `./deploy.sh` (ensuring `prisma db push` + `prisma db seed` run against production DB!) and check:
`curl -s -i https://bedahsoal.muhshi.my.id/api/health`
Expected: `HTTP/2 200` and `"status":"ok"`.

---

## Self-Review Coverage Summary
- Point 1 (Wife's completed packs `skd-cpns-medium-110` & `skd-cpns-2026-kemenpan-4` + length bias + higher difficulty): Covered in **Task 9** (and verified forensically against DB!).
- Point 2 (Hide non-CPNS tracks, focus CPNS): Covered in **Tasks 2, 3, 8**.
- Point 3 (Mandatory feedback on UI/flow, difficulty, & suggestions before viewing results, persistent even if tab closed): Covered in **Tasks 1, 4, 5, 6, 7**.
- Point 4 (Hide price labels & make all free for beta): Covered in **Tasks 2, 3, 8**.
- Point 5 (Additional expert recommendations): Presented directly in conversation response alongside honest UX/product trade-offs.
