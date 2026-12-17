import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';

export type AdminAuthResult =
  | { ok: true; userId: string }
  | { ok: false; response: NextResponse };

export async function requireAdmin(): Promise<AdminAuthResult> {
  let authenticatedUserId: string | undefined;
  try {
    authenticatedUserId = (await auth())?.user?.id;
  } catch {
    authenticatedUserId = undefined;
  }

  if (!authenticatedUserId) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Silakan masuk ke akun Anda terlebih dahulu.' },
        { status: 401 }
      ),
    };
  }

  const user = await db.user.findUnique({
    where: { id: authenticatedUserId },
    select: { id: true, role: true },
  });

  if (!user || user.role !== 'ADMIN') {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Akses ditolak' }, { status: 403 }),
    };
  }

  return { ok: true, userId: user.id };
}
