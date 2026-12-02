# Separated Catalog (`/katalog`) & Hybrid Homepage Hub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Separate the crowded all-in-one homepage catalog into a dedicated `/katalog` page with URL-synced track/edition/search filters and an Editorial Ledger compact view, while turning `/` into a conversion-focused hub with 4 Track Entry Cards and 3 featured 2026 packages.

**Architecture:** Extract pure catalog logic (track metadata, edition classification `2026`/`DRILL`/`CLASSIC`, search/filter/grouping, featured picks, and track summaries) into `src/lib/catalog.ts` and server DB loading into `src/lib/packages.ts`. Use those shared primitives in both the new `src/app/katalog/page.tsx` (`CategorizedCatalog` with cards/ledger toggle + edition filters) and `src/app/page.tsx` (`HomeTrackHub`), then update all `/#katalog` links across navigation, dashboard, and exam views to `/katalog`.

**Tech Stack:** Next.js 16.4.6 App Router (Cache Components + Suspense), React 19, TypeScript, Tailwind CSS v4 (Editorial Paper tokens), Prisma, Vitest.

---

## File Structure

- **Create:** `src/lib/catalog.ts` — Pure catalog metadata, edition classification (`resolvePackageEdition`), filtering, grouping, homepage featured selector (`pickFeaturedHomePackages`), and track summary helper (`summarizeCatalogTracks`).
- **Create:** `src/lib/packages.ts` — Server-only helper `fetchActiveCatalogData()` loading active packages with tryouts and the authenticated user's owned `packageId`s.
- **Create:** `src/components/catalog/HomeTrackHub.tsx` — Homepage hub rendering the 4 Track Entry Cards (`/katalog?track=...`), 3 featured 2026 packages with instant start/checkout actions, and a link to `/katalog`.
- **Create:** `src/app/katalog/page.tsx` — Dedicated `/katalog` route reading `searchParams` (`track`, `edition`, `q`, `view`) inside `<Suspense>` and rendering `UserNav`, header, and `CategorizedCatalog`.
- **Modify:** `src/components/catalog/CategorizedCatalog.tsx` — Re-export shared catalog helpers from `@/lib/catalog`, add `initialTrack` / `initialEdition` / `initialQuery` / `initialView` props, URL sync via `window.history.replaceState`, sub-filter pills (`Semua`, `Format 2026`, `Drill Subtes`, `Arsip Klasik`, `Gratis`), edition badges, and `Kartu` / `Indeks Ringkas` (Editorial Ledger) view toggle.
- **Modify:** `src/app/page.tsx` — Replace inline `CategorizedCatalog` with `HomeTrackHub`, point hero & CTA buttons to `tryout-skd-2026-prediksi-1` and `/katalog`.
- **Modify:** `src/components/auth/UserNav.tsx` — Support `/katalog` in `resolveActiveNav` and update catalog links to `/katalog`.
- **Modify:** `src/components/dashboard/DashboardClient.tsx`, `src/components/dashboard/DashboardAuthGate.tsx`, `src/components/exam/StartExamButton.tsx`, `src/app/(exam)/exam/[sessionId]/page.tsx` — Update `/#katalog` links and redirects to `/katalog`.
- **Test:** `tests/categorized-catalog.test.ts`, `tests/navbar-active.test.ts`, `tests/home-track-hub.test.ts` (new).

---

### Task 1: Shared Catalog Helpers (`src/lib/catalog.ts`) & Server Loader (`src/lib/packages.ts`)

**Files:**
- Create: `src/lib/catalog.ts`
- Create: `src/lib/packages.ts`
- Test: `tests/categorized-catalog.test.ts`

- [ ] **Step 1: Add failing unit tests for edition classification, edition filtering, featured selection, and track summaries**

Append to `tests/categorized-catalog.test.ts`:

```ts
import {
  resolvePackageEdition,
  filterPackagesByEdition,
  pickFeaturedHomePackages,
  summarizeCatalogTracks,
} from '@/lib/catalog';

describe('Catalog Edition & Hub Helpers', () => {
  const sample: PackageData[] = [
    {
      id: 'new-1',
      title: 'SKD CPNS 2026 Format Terbaru — Paket 1',
      slug: 'skd-cpns-2026-prediksi-1',
      description: 'Format KepmenPANRB 674/2026',
      examType: 'SKD_CPNS',
      price: 29000,
      promoPrice: 0,
      isFree: true,
      tryouts: [{ id: 't-new-1', title: 'SKD 2026 P1', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'drill-1',
      title: 'Simulasi Mandiri TIU 60 Soal',
      slug: 'simulasi-tiu-60-mastery',
      description: 'Drill TIU',
      examType: 'SKD_CPNS',
      price: 0,
      promoPrice: null,
      isFree: true,
      tryouts: [{ id: 't-drill-1', title: 'TIU 60', durationMinutes: 60, totalQuestions: 60 }],
    },
    {
      id: 'classic-1',
      title: 'Simulasi SKD CPNS 110 Butir - Level Medium',
      slug: 'skd-cpns-medium-110',
      description: 'Klasik',
      examType: 'SKD_CPNS',
      price: 29000,
      promoPrice: 0,
      isFree: true,
      tryouts: [{ id: 't-classic-1', title: 'SKD Medium', durationMinutes: 100, totalQuestions: 110 }],
    },
    {
      id: 'utbk-1',
      title: 'UTBK-SNBT 2026/2027 Mastery',
      slug: 'utbk-snbt-2026-mastery',
      description: 'TPS & Literasi',
      examType: 'UTBK_SNBT',
      price: 35000,
      promoPrice: null,
      isFree: false,
      tryouts: [{ id: 't-utbk-1', title: 'UTBK 45', durationMinutes: 60, totalQuestions: 45 }],
    },
  ];

  it('classifies SKD packages into 2026, DRILL, and CLASSIC editions', () => {
    expect(resolvePackageEdition(sample[0])).toBe('2026');
    expect(resolvePackageEdition(sample[1])).toBe('DRILL');
    expect(resolvePackageEdition(sample[2])).toBe('CLASSIC');
    expect(resolvePackageEdition(sample[3])).toBe('2026');
  });

  it('filters packages by edition cleanly', () => {
    expect(filterPackagesByEdition(sample, 'ALL')).toHaveLength(4);
    expect(filterPackagesByEdition(sample, '2026').map((p) => p.id)).toEqual(['new-1', 'utbk-1']);
    expect(filterPackagesByEdition(sample, 'DRILL').map((p) => p.id)).toEqual(['drill-1']);
    expect(filterPackagesByEdition(sample, 'CLASSIC').map((p) => p.id)).toEqual(['classic-1']);
  });

  it('picks up to 3 featured packages prioritizing SKD 2026 newest editions', () => {
    const featured = pickFeaturedHomePackages(sample);
    expect(featured.length).toBeLessThanOrEqual(3);
    expect(featured[0].id).toBe('new-1');
  });

  it('summarizes track package counts and question totals', () => {
    const summary = summarizeCatalogTracks(sample);
    const skd = summary.find((s) => s.meta.key === 'SKD_CPNS');
    expect(skd?.packageCount).toBe(3);
    expect(skd?.totalQuestions).toBe(280);
    expect(skd?.hasFree).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/categorized-catalog.test.ts`
Expected: FAIL because `@/lib/catalog` does not exist yet.

- [ ] **Step 3: Implement `src/lib/catalog.ts` and `src/lib/packages.ts`**

Create `src/lib/catalog.ts` with `PackageData`, `CategoryTabMeta`, `CATEGORY_TABS`, `CATEGORIES`, `getCategoryMeta`, `EditionFilter`, `PackageEdition`, `resolvePackageEdition`, `filterPackagesBySearch`, `filterPackagesByCategory`, `filterPackagesByEdition`, `groupPackagesByCategory`, `pickFeaturedHomePackages`, and `summarizeCatalogTracks`.

Create `src/lib/packages.ts` with `fetchActiveCatalogData()` using `db.package.findMany`, `auth()`, and `db.userPackage.findMany`.

- [ ] **Step 4: Run test to verify `src/lib/catalog.ts` passes**

Run: `npx vitest run tests/categorized-catalog.test.ts`
Expected: PASS after `CategorizedCatalog.tsx` re-exports from `@/lib/catalog` (or tests import directly).

---

### Task 2: Upgrade `CategorizedCatalog` with Sub-Filters, Edition Badges, URL Sync & Editorial Ledger View

**Files:**
- Modify: `src/components/catalog/CategorizedCatalog.tsx`
- Test: `tests/categorized-catalog.test.ts`

- [ ] **Step 1: Write failing test for Editorial Ledger view, edition sub-filter pills, and edition badges**

```ts
  it('supports edition badges, sub-filters, and compact ledger table mode', () => {
    const html = renderToStaticMarkup(
      React.createElement(CategorizedCatalog, {
        packages: mockPackages,
        userPackageIds: [],
        initialView: 'ledger',
      })
    );

    expect(html).toContain('Format 2026');
    expect(html).toContain('Indeks Ringkas');
    expect(html).toContain('<table');
  });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/categorized-catalog.test.ts`
Expected: FAIL (`initialView` prop and ledger table not implemented yet).

- [ ] **Step 3: Refactor `src/components/catalog/CategorizedCatalog.tsx`**

- Re-export all types and pure functions from `@/lib/catalog` so existing consumers/tests require zero breaking changes.
- Add optional props: `initialTrack?: string`, `initialEdition?: EditionFilter`, `initialQuery?: string`, `initialView?: 'cards' | 'ledger'`, `initialFreeOnly?: boolean`, `syncUrl?: boolean`.
- Add sub-filter pills (`Semua Edisi`, `Format 2026`, `Drill Subtes`, `Arsip Klasik`, plus `Hanya Gratis`) and view toggle buttons (`Kartu` | `Indeks Ringkas`).
- Render `FORMAT 2026` / `DRILL SUBTES` / `EDISI KLASIK` micro-badge on cards and ledger rows.
- Render compact Editorial Ledger `<table className="w-full border-collapse ...">` when `viewMode === 'ledger'`.
- Sync filter changes via `window.history.replaceState` when `syncUrl` is true on `/katalog`.

- [ ] **Step 4: Run test to verify all `categorized-catalog.test.ts` cases pass**

Run: `npx vitest run tests/categorized-catalog.test.ts`
Expected: PASS (all existing 17 + new tests).

---

### Task 3: Dedicated `/katalog` Route & Homepage `HomeTrackHub`

**Files:**
- Create: `src/components/catalog/HomeTrackHub.tsx`
- Create: `src/app/katalog/page.tsx`
- Modify: `src/app/page.tsx`
- Test: `tests/home-track-hub.test.ts`

- [ ] **Step 1: Write failing test for `HomeTrackHub` (4 track cards + max 3 featured packages + `/katalog` links)**

Create `tests/home-track-hub.test.ts` verifying:
- Renders the 4 track entry cards linking to `/katalog?track=SKD_CPNS`, `/katalog?track=LPDP_TBS`, `/katalog?track=UTBK_SNBT`, `/katalog?track=MATH_OLYMPIAD`.
- Renders at most 3 featured packages directly actionable from `/`.
- Renders CTA link `"Buka Katalog Lengkap"` pointing to `/katalog`.
- Strictly adheres to Editorial Paper design tokens (no `dark:`, no `rounded-xl/2xl/3xl`).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/home-track-hub.test.ts`
Expected: FAIL (`HomeTrackHub` does not exist yet).

- [ ] **Step 3: Implement `src/components/catalog/HomeTrackHub.tsx`, `src/app/katalog/page.tsx`, and update `src/app/page.tsx`**

- `HomeTrackHub.tsx`: Renders the 4 Track Entry Cards (with track code `01 / SKD`, package count, total questions, and `<Link href={...}>Buka Jalur →</Link>`), followed by the 3 Featured 2026 Packages row (with `StartExamButton` / `CheckoutModal` for zero-friction start), and a full-width ledger CTA linking to `/katalog`.
- `src/app/katalog/page.tsx`: Reads `searchParams: Promise<{ track?: string; edition?: string; q?: string; view?: string }>` inside `<Suspense>`, fetches data via `fetchActiveCatalogData()`, defaults `track` to `'SKD_CPNS'` when omitted, renders `UserNav activeTab="catalog"`, Editorial Header, `<CategorizedCatalog syncUrl ... />`, and Footer.
- `src/app/page.tsx`: Uses `fetchActiveCatalogData()` + `<HomeTrackHub />` inside `<section id="katalog">`; updates Hero `"Mulai simulasi gratis"` & bottom CTA to `tryout-skd-2026-prediksi-1` and `"Lihat katalog paket"` / footer catalog link to `/katalog`.

- [ ] **Step 4: Run tests to verify `HomeTrackHub` passes**

Run: `npx vitest run tests/home-track-hub.test.ts tests/editorial-hero.test.ts`
Expected: PASS.

---

### Task 4: Align All `/katalog` Links & Navbar Active State + Full Verification

**Files:**
- Modify: `src/components/auth/UserNav.tsx`
- Modify: `src/components/dashboard/DashboardClient.tsx`
- Modify: `src/components/dashboard/DashboardAuthGate.tsx`
- Modify: `src/components/exam/StartExamButton.tsx`
- Modify: `src/app/(exam)/exam/[sessionId]/page.tsx`
- Test: `tests/navbar-active.test.ts`, `tests/navigation-regressions.test.ts`

- [ ] **Step 1: Add failing test for `/katalog` active nav resolution**

Add `it('identifies catalog when on /katalog', () => { expect(resolveActiveNav('/katalog', '')).toBe('catalog'); });` to `tests/navbar-active.test.ts`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/navbar-active.test.ts`
Expected: FAIL (`resolveActiveNav('/katalog', '')` returns `'home'`).

- [ ] **Step 3: Update `UserNav.tsx` and all remaining `/#katalog` links**

- In `UserNav.tsx`: `if (pathname.startsWith('/katalog')) return 'catalog';` inside `resolveActiveNav`; update all `/#katalog` hrefs to `/katalog`; set desktop quick-start `StartExamButton` to `tryout-skd-2026-prediksi-1` while keeping mobile drawer demo link on `tryout-tiu-60` (matching `navigation-regressions.test.ts`).
- Update `/#katalog` links to `/katalog` in `DashboardClient.tsx`, `DashboardAuthGate.tsx`, `StartExamButton.tsx` (`redirectTo="/katalog"`), and `src/app/(exam)/exam/[sessionId]/page.tsx`.

- [ ] **Step 4: Run full verification gates**

Run:
1. `npx tsc --noEmit` (Expected: 0 errors)
2. `npm test` (Expected: all test suites pass)
3. `npm run build` (Expected: clean Next.js Turbopack build with `/katalog` route included)
