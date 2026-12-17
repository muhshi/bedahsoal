# BedahSoal V2 Evolution Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Modernize all SKD CPNS & Drill TIU question banks to KepmenPANRB 674/2026 format with calibrated TWK/TIU difficulty, ship adaptive one-time UI feedback + per-session soal feedback, complete Mode Latihan, Bookmarks, Question Reports, Admin Dashboard (`/admin`), and evolve the UI into Refined Editorial (Option A).

**Architecture:** We keep LPDP/Math Olympiad untouched behind `FOCUS_CPNS_ONLY = true`, push one clean Prisma schema update adding `QuestionReport` and nullable `ExamFeedback.uiFlowRating`, extend the deterministic SVG Figural generator for all remaining SKD packages, wire dedicated API routes with strict ownership/ADMIN guards, and refine the Editorial Paper design system via semantic CSS tokens while preserving all existing test contracts.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Prisma + PostgreSQL, NextAuth v5, Zustand, KaTeX, Vitest.

---

## File Map

- **Question Banks & Seeds (Task 1)**
  - Modify: `prisma/seeds/figural-svg-generator.ts` (generate deterministic SVG figural sets for Packs 5–8 and Drill TIU 60)
  - Modify: `prisma/seeds/data-skd1-twk.ts`, `prisma/seeds/data-skd1-tiu.ts`
  - Modify: `prisma/seeds/data-skd2-twk.ts`, `prisma/seeds/data-skd2-tiu.ts`
  - Modify: `prisma/seeds/data-skd-medium-twk.ts`, `prisma/seeds/data-skd-medium-tiu.ts`
  - Modify: `prisma/seeds/data-skd-hard-twk.ts`, `prisma/seeds/data-skd-hard-tiu.ts`
  - Modify: `prisma/seeds/data-skd2026-p4-twk.ts`, `prisma/seeds/data-skd2026-p4-tiu.ts`
  - Modify: `prisma/seed-packages.ts`, `prisma/seeds/seed-skd-paket2.ts`, `prisma/seeds/seed-skd-levels.ts`, `prisma/seed.ts`
  - Modify: `src/lib/catalog.ts`
  - Test: `tests/question-bank-integrity.test.ts`

- **Schema & Adaptive Feedback Gate (Task 2)**
  - Modify: `prisma/schema.prisma` (`ExamFeedback.uiFlowRating Int?`, `QuestionReport` model + `QuestionReportStatus` enum)
  - Modify: `src/app/api/sessions/[sessionId]/route.ts`
  - Modify: `src/app/api/sessions/[sessionId]/submit/route.ts`
  - Modify: `src/app/api/sessions/[sessionId]/feedback/route.ts`
  - Modify: `src/app/api/admin/feedback/route.ts`
  - Modify: `src/components/exam/ExamFeedbackGate.tsx`
  - Modify: `src/app/(exam)/exam/[sessionId]/page.tsx`
  - Test: `tests/session-feedback.test.ts`, `tests/exam-feedback-gate.test.ts`, `tests/admin-feedback.test.ts`

- **Mode Latihan End-to-End (Task 3)**
  - Create: `src/app/api/sessions/[sessionId]/check-answer/route.ts`
  - Modify: `src/components/exam/StartExamButton.tsx`
  - Modify: `src/components/catalog/CategorizedCatalog.tsx`
  - Modify: `src/components/catalog/HomeTrackHub.tsx`
  - Modify: `src/components/exam/QuestionViewer.tsx`
  - Test: `tests/latihan-mode.test.ts`

- **Bookmarks & Question Reports (Task 4)**
  - Create: `src/app/api/user/bookmarks/route.ts`
  - Create: `src/app/api/questions/[questionId]/report/route.ts`
  - Modify: `src/components/exam/ExamReviewViewer.tsx`
  - Modify: `src/app/(dashboard)/dashboard/page.tsx`
  - Modify: `src/components/dashboard/DashboardClient.tsx`
  - Test: `tests/bookmarks-and-reports.test.ts`

- **Admin Dashboard (Task 5)**
  - Create: `src/lib/admin-auth.ts`
  - Create: `src/app/api/admin/overview/route.ts`
  - Create: `src/app/api/admin/reports/route.ts`
  - Create: `src/app/api/admin/reports/[reportId]/route.ts`
  - Create: `src/app/admin/page.tsx`
  - Create: `src/components/admin/AdminDashboardClient.tsx`
  - Modify: `src/components/auth/UserNav.tsx`
  - Test: `tests/admin-dashboard.test.ts`

- **Refined Editorial UI Evolution — Option A (Task 6)**
  - Modify: `src/app/globals.css`
  - Modify: `src/components/auth/UserNav.tsx`
  - Modify: `src/app/page.tsx`
  - Modify: `src/components/home/InteractiveDocketCard.tsx`
  - Modify: `src/components/catalog/HomeTrackHub.tsx`
  - Modify: `src/app/katalog/page.tsx`
  - Modify: `src/components/catalog/CategorizedCatalog.tsx`
  - Modify: `src/components/dashboard/DashboardClient.tsx`
  - Modify: `src/components/exam/ExamHeader.tsx`
  - Modify: `src/components/exam/QuestionViewer.tsx`
  - Modify: `src/components/exam/QuestionPalette.tsx`
  - Modify: `src/components/exam/ExamReviewViewer.tsx`
  - Test: `tests/design-tokens.test.ts`, `tests/editorial-hero.test.ts`, full `npm test` + `impeccable detect`

---

### Task 1: Upgrade All Classic SKD CPNS Packages & Drill TIU 60 to Format 2026 + Calibrate TWK/TIU

**Files:**
- Modify: `prisma/seeds/figural-svg-generator.ts`
- Modify: `prisma/seeds/data-skd1-twk.ts`, `prisma/seeds/data-skd1-tiu.ts`
- Modify: `prisma/seeds/data-skd2-twk.ts`, `prisma/seeds/data-skd2-tiu.ts`
- Modify: `prisma/seeds/data-skd-medium-twk.ts`, `prisma/seeds/data-skd-medium-tiu.ts`
- Modify: `prisma/seeds/data-skd-hard-twk.ts`, `prisma/seeds/data-skd-hard-tiu.ts`
- Modify: `prisma/seeds/data-skd2026-p4-twk.ts`, `prisma/seeds/data-skd2026-p4-tiu.ts`
- Modify: `prisma/seed-packages.ts`, `prisma/seeds/seed-skd-paket2.ts`, `prisma/seeds/seed-skd-levels.ts`, `prisma/seed.ts`
- Modify: `src/lib/catalog.ts`
- Test: `tests/question-bank-integrity.test.ts`

- [ ] **Step 1: Extend `figural-svg-generator.ts` to produce deterministic SVG Figural suites for Packs 5–8 and Drill TIU 60**
  - Add `generateExtendedFiguralSpecs()` returning `Record<'skd1' | 'skd2' | 'medium' | 'hard' | 'tiu60', FiguralQuestionSpec[]>` (10 unique visual SVG questions each: 4 Penalaran Matriks 3x3, 3 Figural Serial, 3 Analogi Figural), writing clean SVG files into `public/images/skd-2026/<pack>-q<n>-*.svg`.
  - Ensure all 50 generated questions have balanced correct keys across A/B/C/D/E and zero duplicate stems across all packs.

- [ ] **Step 2: Modernize TWK datasets (`skd1`, `skd2`, `medium`, `hard`, `2026P4`)**
  - Rename legacy `Pilar Negara (...)` subTopics to `Empat Konsensus Kebangsaan` across `data-skd1-twk.ts`, `data-skd2-twk.ts`, `data-skd-medium-twk.ts`, `data-skd-hard-twk.ts`.
  - Upgrade C1–C2 recall items (e.g., `data-skd-hard-twk.ts` #15 Pasal 30 TNI/Polri, `data-skd2026-p4-twk.ts` #15 Bela Negara) to multi-factor HOTS case scenarios with plausible distractors of balanced length.

- [ ] **Step 3: Modernize TIU datasets (`skd1`, `skd2`, `medium`, `hard`, `2026P4`, and Drill TIU 60)**
  - In `data-skd1-tiu.ts`, `data-skd2-tiu.ts`, `data-skd-medium-tiu.ts`, `data-skd-hard-tiu.ts`:
    - Replace all `Analogi Kata` and `Analogi Kalimat` items with `Penalaran Induktif` (4 items) and `Kecukupan Data` (2 items).
    - Replace slots No. 56–65 with the 10 visual SVG Figural items from `generateExtendedFiguralSpecs()`.
    - Upgrade overly simple numeric items in `data-skd-hard-tiu.ts` (#60 cone vs cylinder) and `data-skd2026-p4-tiu.ts` (#45 simple series `3, 6, 18, 72`) to HOTS multi-step quantitative reasoning.
    - Balance option text lengths so `strictlyLongestBest` stays well below psychometric guard thresholds (<= 6 per 35 TIU).
  - In `prisma/seed.ts` (for `simulasi-tiu-60-mastery`):
    - Upgrade the 10 legacy `Analogi Kata`/`Analogi Kalimat` rows to `Penalaran Induktif` & `Kecukupan Data`, replace the last 10 slots with 10 visual SVG Figural items (`tiu60`), and rebalance key distribution across A–E.

- [ ] **Step 4: Update seeders & catalog edition classification**
  - Update `prisma/seed-packages.ts`, `prisma/seeds/seed-skd-paket2.ts`, `prisma/seeds/seed-skd-levels.ts`, and `prisma/seed.ts` to persist `imageUrl` on both `Question` and `Option` rows and update descriptions to reflect Format 2026 (KepmenPANRB 674/2026).
  - Update `src/lib/catalog.ts` `resolvePackageEdition()` so all upgraded 110-question SKD packages resolve as `'2026'` edition.

- [ ] **Step 5: Expand `tests/question-bank-integrity.test.ts` and re-seed DB**
  - Update test assertions in `tests/question-bank-integrity.test.ts` to verify ALL 8 SKD 110-question packages include `Empat Konsensus Kebangsaan`, `Penalaran Induktif`, `Kecukupan Data`, `Penalaran Matriks`, zero `Analogi Kata`/`Analogi Kalimat`, and 10 SVG Figural items.
  - Run: `npx prisma db seed && npx vitest run tests/question-bank-integrity.test.ts tests/categorized-catalog.test.ts`
  - Expected: All integrity & catalog tests PASS.

---

### Task 2: Smart Adaptive Feedback Gate & Schema Update (`QuestionReport` + Nullable `uiFlowRating`)

**Files:**
- Modify: `prisma/schema.prisma`
- Modify: `src/app/api/sessions/[sessionId]/route.ts`
- Modify: `src/app/api/sessions/[sessionId]/submit/route.ts`
- Modify: `src/app/api/sessions/[sessionId]/feedback/route.ts`
- Modify: `src/app/api/admin/feedback/route.ts`
- Modify: `src/components/exam/ExamFeedbackGate.tsx`
- Modify: `src/app/(exam)/exam/[sessionId]/page.tsx`
- Test: `tests/session-feedback.test.ts`, `tests/exam-feedback-gate.test.ts`, `tests/admin-feedback.test.ts`

- [ ] **Step 1: Update `prisma/schema.prisma` and sync database**
  - Change `ExamFeedback.uiFlowRating` to `Int?` and `suggestion String @default("") @db.Text`.
  - Add `enum QuestionReportStatus { OPEN RESOLVED DISMISSED }` and `model QuestionReport`:
    ```prisma
    enum QuestionReportStatus {
      OPEN
      RESOLVED
      DISMISSED
    }

    model QuestionReport {
      id            String               @id @default(cuid())
      questionId    String
      userId        String
      examSessionId String?
      category      String               // TYPO, WRONG_KEY, UNCLEAR_EXPLANATION, BROKEN_MEDIA, OTHER
      note          String               @db.Text
      status        QuestionReportStatus @default(OPEN)
      createdAt     DateTime             @default(now())
      resolvedAt    DateTime?

      question      Question             @relation(fields: [questionId], references: [id], onDelete: Cascade)
      user          User                 @relation(fields: [userId], references: [id], onDelete: Cascade)

      @@index([status, createdAt])
      @@index([questionId])
      @@map("question_reports")
    }
    ```
  - Add back-relations `questionReports QuestionReport[]` on `User` and `Question`.
  - Run: `npx prisma db push && npx prisma generate`

- [ ] **Step 2: Write/update tests for adaptive feedback behavior**
  - In `tests/session-feedback.test.ts`: test that when user has NO prior `uiFlowRating`, omitting `uiFlowRating` returns `400`; when user HAS a prior `ExamFeedback` with `uiFlowRating !== null`, submitting `{ difficultyRating: 4, suggestion: "" }` succeeds (`200`) and persists `uiFlowRating: null`.
  - In `tests/exam-feedback-gate.test.ts`: test `validateExamFeedback` with `hasRatedUiFlow = true` (only requires `difficultyRating` 1–5; `uiFlowRating` and `suggestion` optional) vs `hasRatedUiFlow = false` (requires all three).

- [ ] **Step 3: Implement adaptive feedback backend & UI**
  - Helper check in `GET /api/sessions/[sessionId]`, `POST /api/sessions/[sessionId]/submit`, and `POST /api/sessions/[sessionId]/feedback`:
    ```ts
    const priorUiFeedback =
      typeof db.examFeedback?.findFirst === 'function'
        ? await db.examFeedback.findFirst({
            where: { userId: authenticatedUserId, uiFlowRating: { not: null } },
            select: { id: true },
          })
        : null;
    const hasRatedUiFlow = Boolean(priorUiFeedback);
    ```
  - Include `hasRatedUiFlow` in JSON responses when `requiresFeedback: true`.
  - Update `ExamFeedbackGate.tsx` to accept `hasRatedUiFlow?: boolean`:
    - When `hasRatedUiFlow === true`: hide the UI/Flow rating block completely, show a subtle badge `"Terima kasih sudah menilai tampilan sebelumnya — cukup nilai kualitas soal paket ini"`, require only `difficultyRating` (1–5), and make the comment field optional (`Catatan kualitas soal (opsional)`).
  - Update `GET /api/admin/feedback` to compute `avgUiFlowRating` over `feedbacks.map((f) => f.uiFlowRating).filter((v): v is number => typeof v === 'number')`.

- [ ] **Step 4: Run feedback test suite**
  - Run: `npx vitest run tests/session-feedback.test.ts tests/exam-feedback-gate.test.ts tests/admin-feedback.test.ts tests/session-routes.test.ts tests/session-lifecycle.test.ts`
  - Expected: All tests PASS.

---

### Task 3: Mode `LATIHAN` vs `SIMULASI` End-to-End

**Files:**
- Create: `src/app/api/sessions/[sessionId]/check-answer/route.ts`
- Modify: `src/components/exam/StartExamButton.tsx`
- Modify: `src/components/catalog/CategorizedCatalog.tsx`
- Modify: `src/components/catalog/HomeTrackHub.tsx`
- Modify: `src/components/exam/QuestionViewer.tsx`
- Test: `tests/latihan-mode.test.ts`

- [ ] **Step 1: Write failing tests in `tests/latihan-mode.test.ts`**
  - Verify `POST /api/sessions/[sessionId]/check-answer`:
    - Returns `401` if unauthenticated, `403` if not session owner.
    - Returns `403` (`Zero Answer Leakage`) if `session.mode === 'SIMULASI'`.
    - Returns `200` with `{ isCorrect, correctOptionKey, options, explanation }` when `session.mode === 'LATIHAN'` and valid `questionId` + `selectedOptionId` are supplied.

- [ ] **Step 2: Implement `POST /api/sessions/[sessionId]/check-answer/route.ts`**
  - Verify auth, ownership (`canAccessSession`), session exists, and `session.mode === 'LATIHAN'`.
  - Load the single target `Question` + `options` belonging to `session.tryoutId`.
  - Upsert the user's `ExamAnswer` for that question so progress persists, determine best option / `isCorrect`, and return `{ questionId, isCorrect, scoreAwarded, correctOptionKey, options: [{ id, key, score }], explanation, explanationImageUrl }`.

- [ ] **Step 3: Wire Mode Selector in Catalog & `StartExamButton` + Live Explanation in `QuestionViewer`**
  - Add optional `mode?: 'SIMULASI' | 'LATIHAN'` prop to `StartExamButton` (default `'SIMULASI'`), forwarding `{ tryoutId, mode }` to `/api/sessions/start`.
  - Add a clean Mode Switcher (`Simulasi Resmi` | `Mode Latihan`) in `CategorizedCatalog.tsx` and `HomeTrackHub.tsx` with clear micro-copy explaining the difference (Simulasi = timer ketat & Peringkat Nasional; Latihan = cek pembahasan langsung per soal).
  - In `QuestionViewer.tsx`: read `mode` and `sessionId` from `useExamStore`. When `mode === 'LATIHAN'` and the current question has a selected option, show a **"Cek Pembahasan Soal Ini"** button that calls `/api/sessions/${sessionId}/check-answer` and renders an inline editorial explanation drawer with option score badges (including TKP 1–5 breakdown).

- [ ] **Step 4: Run tests**
  - Run: `npx vitest run tests/latihan-mode.test.ts tests/question-viewer.test.ts tests/categorized-catalog.test.ts`
  - Expected: PASS.

---

### Task 4: Bookmark Soal & Lapor Soal (`QuestionReport`)

**Files:**
- Create: `src/app/api/user/bookmarks/route.ts`
- Create: `src/app/api/questions/[questionId]/report/route.ts`
- Modify: `src/components/exam/ExamReviewViewer.tsx`
- Modify: `src/app/(dashboard)/dashboard/page.tsx`
- Modify: `src/components/dashboard/DashboardClient.tsx`
- Test: `tests/bookmarks-and-reports.test.ts`

- [ ] **Step 1: Write failing tests in `tests/bookmarks-and-reports.test.ts`**
  - Test `GET/POST/DELETE /api/user/bookmarks`: auth guard (`401`), toggle create/delete bookmark, list user bookmarks.
  - Test `POST /api/questions/[questionId]/report`: auth guard (`401`), category validation (`400`), note min length 5 (`400`), successful report creation (`201`).

- [ ] **Step 2: Implement Bookmark & Report APIs**
  - `src/app/api/user/bookmarks/route.ts`:
    - `GET`: returns authenticated user's bookmarks with `question` (`id`, `orderNumber`, `category`, `subTopic`, `text`, `explanation`, `tryout.title`, `options`).
    - `POST`: accepts `{ questionId }`, toggles bookmark (if exists delete and return `{ bookmarked: false }`, else create and return `{ bookmarked: true }`).
    - `DELETE`: deletes bookmark by `?questionId=...` for authenticated user.
  - `src/app/api/questions/[questionId]/report/route.ts`:
    - `POST`: validates `category` in `['TYPO', 'WRONG_KEY', 'UNCLEAR_EXPLANATION', 'BROKEN_MEDIA', 'OTHER']` and `note` (5–1000 chars), verifies question exists, creates `QuestionReport` record.

- [ ] **Step 3: Integrate Bookmark & Lapor Soal into `ExamReviewViewer.tsx` and Dashboard**
  - In `ExamReviewViewer.tsx`: fetch user's bookmarked question IDs on mount; add crisp **"Simpan Soal"** (Bookmark toggle) and **"Lapor Soal"** (opens compact inline report panel) controls on the question card header.
  - In `src/app/(dashboard)/dashboard/page.tsx` & `DashboardClient.tsx`: fetch user's bookmarked questions and render a clean **"Soal Tersimpan"** panel/drawer where users can review bookmarked questions with their explanations or remove them.

- [ ] **Step 4: Run tests**
  - Run: `npx vitest run tests/bookmarks-and-reports.test.ts tests/review-remedial.test.ts tests/dashboard-client-diagnostics.test.ts`
  - Expected: PASS.

---

### Task 5: Protected Admin Dashboard (`/admin`)

**Files:**
- Create: `src/lib/admin-auth.ts`
- Create: `src/app/api/admin/overview/route.ts`
- Create: `src/app/api/admin/reports/route.ts`
- Create: `src/app/api/admin/reports/[reportId]/route.ts`
- Create: `src/app/admin/page.tsx`
- Create: `src/components/admin/AdminDashboardClient.tsx`
- Modify: `src/components/auth/UserNav.tsx`
- Test: `tests/admin-dashboard.test.ts`

- [ ] **Step 1: Write failing tests in `tests/admin-dashboard.test.ts`**
  - Verify `requireAdmin()` returns `401` when unauthenticated, `403` when `role === 'USER'`, and `{ userId }` when `role === 'ADMIN'`.
  - Verify `GET /api/admin/overview` returns aggregate counts & per-tryout difficulty stats.
  - Verify `GET /api/admin/reports` and `PATCH /api/admin/reports/[reportId]` allow resolving/dismissing reports with status validation.

- [ ] **Step 2: Implement `src/lib/admin-auth.ts` and Admin API routes**
  - `requireAdmin()` checks `auth()`, queries `db.user.findUnique({ where: { id }, select: { id: true, role: true } })`, returns `{ ok: true, userId }` or `{ ok: false, response: NextResponse }`.
  - `GET /api/admin/overview`: returns `{ metrics: { totalUsers, completedSessions, passRate, totalPackages, totalQuestions, totalFeedbacks, avgUiFlowRating, avgDifficultyRating, openReports }, packages, recentTransactions }`.
  - `GET /api/admin/reports`: returns all `QuestionReport` items ordered by status (`OPEN` first) & `createdAt desc`, including question snippet, tryout title, and reporter info.
  - `PATCH /api/admin/reports/[reportId]`: validates `status` in `['OPEN', 'RESOLVED', 'DISMISSED']`, updates `status` & `resolvedAt`, records `AuditLog`.

- [ ] **Step 3: Build `/admin` Page & `AdminDashboardClient.tsx`**
  - `src/app/admin/page.tsx`: Server Component checking `auth()` + `db.user.findUnique` role `ADMIN`. Renders clean access-denied editorial notice if non-admin, or loads initial admin data and renders `<AdminDashboardClient />`.
  - `AdminDashboardClient.tsx`: 4 tabs — **Ringkasan**, **Feedback**, **Laporan Soal** (with one-click Selesai / Abaikan status buttons), **Paket & Transaksi** — styled in Refined Editorial (Option A).
  - Add conditional **"Panel Admin"** link inside `UserNav.tsx` dropdown strictly when `(session.user as { role?: string }).role === 'ADMIN'`.

- [ ] **Step 4: Run admin tests**
  - Run: `npx vitest run tests/admin-dashboard.test.ts tests/admin-feedback.test.ts`
  - Expected: PASS.

---

### Task 6: Refined Editorial Design Evolution (Option A) & Final Verification

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/auth/UserNav.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/components/home/InteractiveDocketCard.tsx`
- Modify: `src/components/catalog/HomeTrackHub.tsx`
- Modify: `src/app/katalog/page.tsx`
- Modify: `src/components/catalog/CategorizedCatalog.tsx`
- Modify: `src/components/dashboard/DashboardClient.tsx`
- Modify: `src/components/exam/ExamHeader.tsx`
- Modify: `src/components/exam/QuestionViewer.tsx`
- Modify: `src/components/exam/QuestionPalette.tsx`
- Modify: `src/components/exam/ExamReviewViewer.tsx`

- [ ] **Step 1: Refine `src/app/globals.css` design tokens & utilities**
  - Keep every required CSS custom property (`--paper`, `--paper-2`, `--paper-3`, `--white`, `--ink`, `--ink-2`, `--ink-3`, `--line`, `--line-strong`, `--red-stamp`, `--red-dark`, `--green-stamp`, `--amber-flag`, `--blue-ink`) and `.shadow-paper`, `.shadow-paper-lg`, `.shadow-paper-hover` intact for `tests/design-tokens.test.ts`.
  - Soften the paper palette contrast slightly for modern editorial warmth (`--paper: #f6f3ea`, `--white: #fffdf8`, subtle 1.4% grid opacity), add refined semantic utilities:
    - `.editorial-card` (`border border-line-strong bg-white shadow-[0_1px_2px_rgba(25,23,19,0.04)]`)
    - `.editorial-card-hover` (subtle border darkening to `border-ink` + gentle `-1px` lift + refined `0 8px 24px -12px rgba(25,23,19,0.14)` shadow)
    - `h1, h2, h3 { text-wrap: balance; }`, `tabular-nums` helper, focus-visible ring using `--red-stamp` / `--ink`, themed selection & scrollbar.

- [ ] **Step 2: Apply Refined Editorial hierarchy across Landing, Nav, and Katalog**
  - Replace hardcoded hex colors with semantic Tailwind tokens (`bg-paper`, `bg-white`, `text-ink`, `text-ink-2`, `text-ink-3`, `border-line`, `border-line-strong`, `text-red-stamp`, `text-green-stamp`).
  - Remove decorative `01 —` / `02 —` section prefixes and `✳` unicode ornaments (use crisp Lucide icons or clean typographic spacing).
  - Soften resting cards from heavy `#191713` + `6px 6px 0` brutalist boxes to `.editorial-card` / `.editorial-card-hover`, reserving bold `border-ink` + `shadow-paper` exclusively for primary CTAs, active selections, and the Interactive Docket Card hero centerpiece.
  - Bump cramped `9px` mono metadata labels to readable `11px` (`text-[11px]`) or clean sans-serif body labels; reserve `font-mono` for scores, timers, counts, and question codes.
  - Preserve all strings tested by `tests/editorial-hero.test.ts` and `tests/navbar-active.test.ts`.

- [ ] **Step 3: Apply Refined Editorial calm focus to Dashboard & CBT Exam / Review**
  - `DashboardClient.tsx`: calm analytical hierarchy with softer stat cards, `tabular-nums` on every metric, cleaner table dividers, and Bookmarks section.
  - `ExamHeader.tsx`, `QuestionViewer.tsx`, `QuestionPalette.tsx`, `ExamReviewViewer.tsx`: distraction-free reading surface (`bg-white`, `border-line-strong`, generous padding, `max-w-[68ch]` reading measure for stems and explanations, crisp selected/hover states without jitter).

- [ ] **Step 4: Run Impeccable detector + 4 Mandatory Verification Gates**
  - Run: `.agents/skills/impeccable/scripts/impeccable detect --json --changed`
  - Run: `npx tsc --noEmit`
  - Run: `npm test`
  - Run: `npm run build`
  - Verify live health if deployed or local dev check.
