import { auth } from '@/auth';
import { getActiveExamTracks } from '@/lib/catalog-config';
import { db } from '@/lib/db';
import type { PackageData } from '@/lib/catalog';

export async function fetchActiveCatalogData(): Promise<{
  packages: PackageData[];
  userPackageIds: string[];
}> {
  let packages: PackageData[] = [];
  let userPackageIds: string[] = [];

  try {
    const [fetchedPackages, session] = await Promise.all([
      db.package.findMany({
        where: {
          isActive: true,
          examType: { in: getActiveExamTracks() },
        },
        include: {
          tryouts: {
            select: {
              id: true,
              title: true,
              durationMinutes: true,
              totalQuestions: true,
            },
          },
        },
        orderBy: [{ examType: 'asc' }, { createdAt: 'desc' }],
      }),
      auth().catch(() => null),
    ]);

    packages = fetchedPackages;

    if (session?.user?.id) {
      const userPackages = await db.userPackage.findMany({
        where: { userId: session.user.id },
        select: { packageId: true },
      });
      userPackageIds = userPackages.map((up) => up.packageId);
    }
  } catch (err) {
    console.error('Failed to fetch packages from DB:', err);
  }

  return { packages, userPackageIds };
}
