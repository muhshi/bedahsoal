import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST as trackPageView } from '@/app/api/analytics/pageview/route';
import {
  classifyDeviceType,
  extractTrafficSource,
  isBotUserAgent,
  normalizeTrackedPath,
} from '@/lib/analytics';
import { db } from '@/lib/db';
import { auth } from '@/auth';

vi.mock('@/auth', () => ({ auth: vi.fn() }));
vi.mock('@/lib/db', () => ({
  db: {
    pageView: { create: vi.fn() },
  },
}));

describe('First-Party Traffic Analytics', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(auth).mockResolvedValue(null as any);
  });

  it('normalizes paths, classifies devices, detects bots, and labels social referrers', () => {
    expect(normalizeTrackedPath('/exam/cm123abc')).toBe('/exam/[session]');
    expect(normalizeTrackedPath('/katalog/')).toBe('/katalog');
    expect(normalizeTrackedPath('/admin')).toBeNull();
    expect(normalizeTrackedPath('/api/health')).toBeNull();

    expect(classifyDeviceType('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile')).toBe('MOBILE');
    expect(classifyDeviceType('Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)')).toBe('TABLET');
    expect(classifyDeviceType('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')).toBe('DESKTOP');

    expect(isBotUserAgent('Googlebot/2.1')).toBe(true);
    expect(isBotUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)')).toBe(false);

    expect(extractTrafficSource('https://www.threads.net/@muhshi/post/123', null, 'bedahsoal.muhshi.my.id')).toBe('Threads');
    expect(extractTrafficSource('https://l.instagram.com/', null, 'bedahsoal.muhshi.my.id')).toBe('Instagram');
    expect(extractTrafficSource('https://bedahsoal.muhshi.my.id/katalog', null, 'bedahsoal.muhshi.my.id')).toBe('Internal');
    expect(extractTrafficSource(null, 'threads_bio', 'bedahsoal.muhshi.my.id')).toBe('threads_bio');
    expect(extractTrafficSource(null, null, 'bedahsoal.muhshi.my.id')).toBe('Direct');
  });

  it('ignores bot traffic and /admin paths in POST /api/analytics/pageview', async () => {
    const botReq = new NextRequest('http://localhost:3000/api/analytics/pageview', {
      method: 'POST',
      headers: { 'user-agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' },
      body: JSON.stringify({ path: '/' }),
    });
    const botRes = await trackPageView(botReq);
    expect((await botRes.json()).tracked).toBe(false);
    expect(db.pageView.create).not.toHaveBeenCalled();

    const adminReq = new NextRequest('http://localhost:3000/api/analytics/pageview', {
      method: 'POST',
      headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X)' },
      body: JSON.stringify({ path: '/admin' }),
    });
    const adminRes = await trackPageView(adminReq);
    expect((await adminRes.json()).tracked).toBe(false);
    expect(db.pageView.create).not.toHaveBeenCalled();
  });

  it('records normalized pageview with hashed visitorId and source', async () => {
    vi.mocked(auth).mockResolvedValueOnce({ user: { id: 'u-1' } } as any);
    vi.mocked(db.pageView.create).mockResolvedValueOnce({ id: 'pv-1' } as any);

    const req = new NextRequest('http://localhost:3000/api/analytics/pageview', {
      method: 'POST',
      headers: {
        'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile',
        host: 'bedahsoal.muhshi.my.id',
      },
      body: JSON.stringify({
        path: '/exam/sess-999',
        referrer: 'https://www.threads.net/',
        visitorId: 'visitor-abc-123',
      }),
    });

    const res = await trackPageView(req);
    expect(res.status).toBe(201);
    expect(db.pageView.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        path: '/exam/[session]',
        referrer: 'Threads',
        deviceType: 'MOBILE',
        userId: 'u-1',
      }),
    });
  });
});
