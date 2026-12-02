/**
 * Session ownership guard used by active-session, submit and review routes.
 *
 * All exam sessions require an authenticated user, and only the session owner
 * may read, submit, or review the session.
 */
export const DEMO_USER_ID = 'user-demo-1';

export function canAccessSession(
  sessionUserId: string | null | undefined,
  authenticatedUserId: string | null | undefined
): boolean {
  if (!authenticatedUserId) return false;
  if (!sessionUserId) return false;
  return sessionUserId === authenticatedUserId;
}
