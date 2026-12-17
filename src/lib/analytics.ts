import crypto from 'node:crypto';

const BOT_USER_AGENT_RE =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|discordbot|headless|lighthouse|curl|wget|python-requests/i;

export type DeviceType = 'MOBILE' | 'TABLET' | 'DESKTOP';

export function isBotUserAgent(ua: string | null | undefined): boolean {
  if (!ua) return false;
  return BOT_USER_AGENT_RE.test(ua);
}

export function classifyDeviceType(ua: string | null | undefined): DeviceType {
  if (!ua) return 'DESKTOP';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua)) {
    return 'TABLET';
  }
  if (/mobile|iphone|ipod|android.*mobi|blackberry|iemobile|opera mini/i.test(ua)) {
    return 'MOBILE';
  }
  return 'DESKTOP';
}

export function normalizeTrackedPath(rawPath: string | null | undefined): string | null {
  if (!rawPath || typeof rawPath !== 'string') return null;
  const trimmed = rawPath.trim().split('?')[0].split('#')[0];
  if (!trimmed.startsWith('/')) return null;
  // Never track internal admin or API routes
  if (trimmed.startsWith('/admin') || trimmed.startsWith('/api') || trimmed.startsWith('/_next')) {
    return null;
  }
  // Collapse dynamic exam session IDs into a clean bucket
  if (trimmed.startsWith('/exam/')) {
    return '/exam/[session]';
  }
  return trimmed.length > 1 && trimmed.endsWith('/') ? trimmed.slice(0, -1) : trimmed;
}

export function extractTrafficSource(
  rawReferrer: string | null | undefined,
  utmSource: string | null | undefined,
  ownHost?: string | null
): string {
  const cleanUtm = utmSource?.trim().toLowerCase();
  if (cleanUtm) {
    return cleanUtm.slice(0, 60);
  }

  if (!rawReferrer || typeof rawReferrer !== 'string' || !rawReferrer.trim()) {
    return 'Direct';
  }

  try {
    const parsed = new URL(rawReferrer.trim());
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    if (!host) return 'Direct';
    if (ownHost && host === ownHost.toLowerCase().replace(/^www\./, '')) {
      return 'Internal';
    }
    if (host.includes('threads.net') || host.includes('threads.com')) return 'Threads';
    if (host.includes('instagram.com') || host === 'l.instagram.com') return 'Instagram';
    if (host === 't.co' || host.includes('twitter.com') || host === 'x.com') return 'X / Twitter';
    if (host.includes('facebook.com') || host.includes('fb.com') || host === 'l.facebook.com') {
      return 'Facebook';
    }
    if (host.includes('tiktok.com')) return 'TikTok';
    if (host.includes('google.')) return 'Google Search';
    if (host.includes('whatsapp.com')) return 'WhatsApp';
    if (host.includes('t.me') || host.includes('telegram.')) return 'Telegram';
    if (host.includes('linkedin.com')) return 'LinkedIn';
    return host.slice(0, 60);
  } catch {
    return 'Direct';
  }
}

export function computeVisitorHash(
  visitorId: string | null | undefined,
  ip: string | null | undefined,
  ua: string | null | undefined
): string {
  const raw = visitorId?.trim()
    ? `vid:${visitorId.trim()}`
    : `net:${ip?.trim() || 'unknown'}|${ua?.trim() || 'unknown'}`;
  return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 24);
}
