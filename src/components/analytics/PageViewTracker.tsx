'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const VISITOR_STORAGE_KEY = 'bedahsoal_vid_v1';

function getOrCreateVisitorId(): string | null {
  try {
    let existing = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    if (!existing) {
      existing =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem(VISITOR_STORAGE_KEY, existing);
    }
    return existing;
  } catch {
    return null;
  }
}

export function PageViewTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<{ path: string; at: number } | null>(null);

  useEffect(() => {
    if (!pathname) return;
    if (pathname.startsWith('/admin') || pathname.startsWith('/api')) return;

    const now = Date.now();
    // Deduplicate React StrictMode double-fire within 1.5s for the same route
    if (
      lastTrackedRef.current &&
      lastTrackedRef.current.path === pathname &&
      now - lastTrackedRef.current.at < 1500
    ) {
      return;
    }
    lastTrackedRef.current = { path: pathname, at: now };

    const visitorId = getOrCreateVisitorId();
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const payload = JSON.stringify({
      path: pathname,
      referrer: document.referrer || null,
      utmSource,
      visitorId,
    });

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/api/analytics/pageview', blob);
        return;
      }
    } catch {
      // Fall through to fetch
    }

    fetch('/api/analytics/pageview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}

export default PageViewTracker;
