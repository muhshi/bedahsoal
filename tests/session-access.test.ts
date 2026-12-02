import { describe, expect, it } from 'vitest';
import { canAccessSession } from '../src/lib/session-access';

describe('canAccessSession', () => {
  it('denies access when nobody is authenticated', () => {
    expect(canAccessSession('someone-else', undefined)).toBe(false);
    expect(canAccessSession('someone-else', null)).toBe(false);
  });

  it('allows the authenticated owner', () => {
    expect(canAccessSession('user-1', 'user-1')).toBe(true);
  });

  it('rejects another authenticated user', () => {
    expect(canAccessSession('user-1', 'user-2')).toBe(false);
  });

  it('denies access to legacy demo or unowned sessions for other users', () => {
    expect(canAccessSession('user-demo-1', 'user-2')).toBe(false);
    expect(canAccessSession(null, 'user-2')).toBe(false);
  });
});
