import { db } from '@/lib/db';

export interface DailyTrafficPoint {
  date: string;
  isoDate: string;
  views: number;
  visitors: number;
}

export interface RankedCount {
  label: string;
  count: number;
  percentage: number;
}

export interface FunnelStep {
  label: string;
  count: number;
  conversionPct: number | null;
}

export interface SubTopicHardness {
  category: string;
  subTopic: string;
  avgAccuracyPct: number;
  attempts: number;
}

export interface AdminAnalyticsSummary {
  traffic: {
    viewsToday: number;
    visitorsToday: number;
    views7d: number;
    visitors7d: number;
    views30d: number;
    visitors30d: number;
    daily14d: DailyTrafficPoint[];
    topSources: RankedCount[];
    topPages: RankedCount[];
    devices: RankedCount[];
  };
  funnel: {
    steps: FunnelStep[];
    completionRatePct: number;
    totalStartedSessions: number;
    abandonedSessions: number;
    simulasiSessions: number;
    latihanSessions: number;
  };
  cbt: {
    avgTwkScore: number;
    avgTiuScore: number;
    avgTkpScore: number;
    hardestTopics: SubTopicHardness[];
  };
}

const DAY_MS = 24 * 60 * 60 * 1000;
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function toWibDayKey(date: Date): string {
  const shifted = new Date(date.getTime() + WIB_OFFSET_MS);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const d = String(shifted.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatShortWibDate(isoDate: string): string {
  const [, mStr, dStr] = isoDate.split('-');
  const mIdx = Math.max(0, Math.min(11, Number(mStr) - 1));
  return `${Number(dStr)} ${MONTH_NAMES[mIdx]}`;
}

function rankMap(counts: Map<string, number>, total: number, limit = 6): RankedCount[] {
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, count]) => ({
      label,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    }));
}

export async function fetchAdminAnalytics(): Promise<AdminAnalyticsSummary> {
  const now = new Date();
  const since30d = new Date(now.getTime() - 30 * DAY_MS);
  const since7d = new Date(now.getTime() - 7 * DAY_MS);
  const todayKey = toWibDayKey(now);

  const [pageViews, totalUsers, sessions, totalFeedbacks, recentAnswers] = await Promise.all([
    typeof db.pageView?.findMany === 'function'
      ? db.pageView.findMany({
          where: { createdAt: { gte: since30d } },
          select: {
            path: true,
            referrer: true,
            visitorHash: true,
            deviceType: true,
            createdAt: true,
          },
          take: 25000,
        })
      : Promise.resolve([]),
    typeof db.user?.count === 'function' ? db.user.count() : Promise.resolve(0),
    typeof db.examSession?.findMany === 'function'
      ? db.examSession.findMany({
          select: {
            id: true,
            userId: true,
            mode: true,
            status: true,
            deadline: true,
            subtestScores: true,
          },
          take: 5000,
        })
      : Promise.resolve([]),
    typeof db.examFeedback?.count === 'function' ? db.examFeedback.count() : Promise.resolve(0),
    typeof db.examAnswer?.findMany === 'function'
      ? db.examAnswer.findMany({
          where: {
            examSession: {
              status: 'COMPLETED',
            },
          },
          select: {
            scoreAwarded: true,
            question: {
              select: {
                category: true,
                subTopic: true,
                options: { select: { score: true } },
              },
            },
          },
          orderBy: { answeredAt: 'desc' },
          take: 4000,
        })
      : Promise.resolve([]),
  ]);

  // 1. Traffic Aggregation
  const visitorsTodaySet = new Set<string>();
  const visitors7dSet = new Set<string>();
  const visitors30dSet = new Set<string>();
  let viewsToday = 0;
  let views7d = 0;

  const dailyBuckets = new Map<string, { views: number; visitors: Set<string> }>();
  const last14Keys: string[] = [];
  for (let i = 13; i >= 0; i--) {
    const key = toWibDayKey(new Date(now.getTime() - i * DAY_MS));
    last14Keys.push(key);
    dailyBuckets.set(key, { views: 0, visitors: new Set() });
  }

  const sourceCounts = new Map<string, number>();
  const pageCounts = new Map<string, number>();
  const deviceCounts = new Map<string, number>();

  for (const pv of pageViews) {
    const created = pv.createdAt instanceof Date ? pv.createdAt : new Date(pv.createdAt);
    const dayKey = toWibDayKey(created);

    visitors30dSet.add(pv.visitorHash);
    if (created >= since7d) {
      views7d++;
      visitors7dSet.add(pv.visitorHash);
    }
    if (dayKey === todayKey) {
      viewsToday++;
      visitorsTodaySet.add(pv.visitorHash);
    }

    const bucket = dailyBuckets.get(dayKey);
    if (bucket) {
      bucket.views++;
      bucket.visitors.add(pv.visitorHash);
    }

    const src = pv.referrer || 'Direct';
    if (src !== 'Internal') {
      sourceCounts.set(src, (sourceCounts.get(src) || 0) + 1);
    }
    pageCounts.set(pv.path, (pageCounts.get(pv.path) || 0) + 1);
    const dev = pv.deviceType || 'DESKTOP';
    deviceCounts.set(dev, (deviceCounts.get(dev) || 0) + 1);
  }

  const totalExternalSources = Array.from(sourceCounts.values()).reduce((a, b) => a + b, 0);
  const daily14d: DailyTrafficPoint[] = last14Keys.map((isoDate) => {
    const b = dailyBuckets.get(isoDate)!;
    return {
      isoDate,
      date: formatShortWibDate(isoDate),
      views: b.views,
      visitors: b.visitors.size,
    };
  });

  // 2. Funnel & Session Mode Aggregation
  const totalStartedSessions = sessions.length;
  const completedSessions = sessions.filter((s) => s.status === 'COMPLETED');
  const abandonedSessions = sessions.filter(
    (s) => s.status === 'IN_PROGRESS' && new Date(s.deadline).getTime() < now.getTime()
  ).length;
  const simulasiSessions = sessions.filter((s) => s.mode === 'SIMULASI').length;
  const latihanSessions = sessions.filter((s) => s.mode === 'LATIHAN').length;
  const uniqueUsersStarted = new Set(sessions.map((s) => s.userId)).size;
  const uniqueUsersCompleted = new Set(completedSessions.map((s) => s.userId)).size;

  const rawFunnelCounts = [
    { label: 'Pengunjung Unik (30h)', count: visitors30dSet.size },
    { label: 'Akun Terdaftar', count: totalUsers },
    { label: 'Peserta Mulai Tryout', count: uniqueUsersStarted },
    { label: 'Peserta Selesai Tryout', count: uniqueUsersCompleted },
    { label: 'Feedback Terkirim', count: totalFeedbacks },
  ];

  const funnelSteps: FunnelStep[] = rawFunnelCounts.map((step, idx) => {
    if (idx === 0) return { ...step, conversionPct: null };
    const prev = rawFunnelCounts[idx - 1].count;
    return {
      ...step,
      conversionPct: prev > 0 ? Math.min(100, Math.round((step.count / prev) * 100)) : 0,
    };
  });

  const completionRatePct =
    totalStartedSessions > 0
      ? Math.round((completedSessions.length / totalStartedSessions) * 100)
      : 0;

  // 3. CBT Subtest Averages & Hardest Sub-Topics
  let twkSum = 0;
  let twkCnt = 0;
  let tiuSum = 0;
  let tiuCnt = 0;
  let tkpSum = 0;
  let tkpCnt = 0;

  for (const s of completedSessions) {
    const scores = s.subtestScores as Record<string, unknown> | null;
    if (!scores || typeof scores !== 'object') continue;
    if (typeof scores.TWK === 'number') {
      twkSum += scores.TWK;
      twkCnt++;
    }
    if (typeof scores.TIU === 'number') {
      tiuSum += scores.TIU;
      tiuCnt++;
    }
    if (typeof scores.TKP === 'number') {
      tkpSum += scores.TKP;
      tkpCnt++;
    }
  }

  const topicStats = new Map<
    string,
    { category: string; subTopic: string; earned: number; max: number; attempts: number }
  >();
  for (const ans of recentAnswers) {
    const cat = ans.question?.category || 'Umum';
    const sub = ans.question?.subTopic || cat;
    const key = `${cat}::${sub}`;
    const opts = ans.question?.options || [];
    const maxScore = opts.length > 0 ? Math.max(...opts.map((o) => o.score), 5) : 5;
    const prev = topicStats.get(key) || {
      category: cat,
      subTopic: sub,
      earned: 0,
      max: 0,
      attempts: 0,
    };
    prev.earned += Math.max(0, ans.scoreAwarded);
    prev.max += maxScore > 0 ? maxScore : 5;
    prev.attempts += 1;
    topicStats.set(key, prev);
  }

  const hardestTopics: SubTopicHardness[] = Array.from(topicStats.values())
    .filter((t) => t.attempts >= 3 && t.max > 0)
    .map((t) => ({
      category: t.category,
      subTopic: t.subTopic,
      avgAccuracyPct: Math.round((t.earned / t.max) * 100),
      attempts: t.attempts,
    }))
    .sort((a, b) => a.avgAccuracyPct - b.avgAccuracyPct)
    .slice(0, 6);

  return {
    traffic: {
      viewsToday,
      visitorsToday: visitorsTodaySet.size,
      views7d,
      visitors7d: visitors7dSet.size,
      views30d: pageViews.length,
      visitors30d: visitors30dSet.size,
      daily14d,
      topSources: rankMap(sourceCounts, totalExternalSources, 6),
      topPages: rankMap(pageCounts, pageViews.length, 6),
      devices: rankMap(deviceCounts, pageViews.length, 3),
    },
    funnel: {
      steps: funnelSteps,
      completionRatePct,
      totalStartedSessions,
      abandonedSessions,
      simulasiSessions,
      latihanSessions,
    },
    cbt: {
      avgTwkScore: twkCnt > 0 ? Math.round(twkSum / twkCnt) : 0,
      avgTiuScore: tiuCnt > 0 ? Math.round(tiuSum / tiuCnt) : 0,
      avgTkpScore: tkpCnt > 0 ? Math.round(tkpSum / tkpCnt) : 0,
      hardestTopics,
    },
  };
}
