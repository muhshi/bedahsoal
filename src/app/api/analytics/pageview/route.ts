import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';
import {
  classifyDeviceType,
  computeVisitorHash,
  extractTrafficSource,
  isBotUserAgent,
  normalizeTrackedPath,
} from '@/lib/analytics';

export async function POST(request: NextRequest) {
  try {
    const ua = request.headers.get('user-agent');
    if (isBotUserAgent(ua)) {
      return NextResponse.json({ tracked: false, reason: 'bot' }, { status: 200 });
    }

    let body: Record<string, unknown> = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ tracked: false, reason: 'invalid_json' }, { status: 400 });
    }

    const path = normalizeTrackedPath(typeof body.path === 'string' ? body.path : null);
    if (!path) {
      return NextResponse.json({ tracked: false, reason: 'ignored_path' }, { status: 200 });
    }

    const rawReferrer = typeof body.referrer === 'string' ? body.referrer : null;
    const utmSource = typeof body.utmSource === 'string' ? body.utmSource : null;
    const visitorId = typeof body.visitorId === 'string' ? body.visitorId : null;
    const host = request.headers.get('host')?.split(':')[0] ?? null;
    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : null;

    const referrer = extractTrafficSource(rawReferrer, utmSource, host);
    const deviceType = classifyDeviceType(ua);
    const visitorHash = computeVisitorHash(visitorId, clientIp, ua);

    let userId: string | null = null;
    try {
      userId = (await auth())?.user?.id ?? null;
    } catch {
      userId = null;
    }

    await db.pageView.create({
      data: {
        path,
        referrer,
        visitorHash,
        deviceType,
        userId,
      },
    });

    return NextResponse.json({ tracked: true }, { status: 201 });
  } catch (error) {
    console.error('Error recording pageview:', error);
    return NextResponse.json({ tracked: false }, { status: 200 });
  }
}
