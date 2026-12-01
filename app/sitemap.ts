import { execFileSync } from 'node:child_process';
import { MetadataRoute } from 'next';
import { buildAbsoluteUrl } from './lib/site';

export const dynamic = 'force-static';

function getFallbackBuildDate(): Date {
  const envIso = process.env.NEXT_PUBLIC_LAST_COMMIT_ISO;
  if (envIso) {
    const parsed = new Date(envIso);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date();
}

function getLastModifiedForPaths(paths: string[]): Date {
  try {
    const output = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();

    if (output) {
      const parsed = new Date(output);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed;
      }
    }
  } catch {
    // Fall back to the build/commit timestamp if git metadata is unavailable.
  }

  return getFallbackBuildDate();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: buildAbsoluteUrl('/'),
      lastModified: getLastModifiedForPaths([
        'app/page.tsx',
        'app/layout.tsx',
        'app/components',
        'app/data/publications.ts',
      ]),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: buildAbsoluteUrl('/publications/'),
      lastModified: getLastModifiedForPaths([
        'app/publications',
        'app/components/PublicationsList.tsx',
        'app/data/publications.ts',
        'app/utils/citation.ts',
      ]),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl('/privacy-policy/'),
      lastModified: getLastModifiedForPaths(['app/privacy-policy/page.tsx']),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: buildAbsoluteUrl('/terms-of-service/'),
      lastModified: getLastModifiedForPaths(['app/terms-of-service/page.tsx']),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: buildAbsoluteUrl('/phils-weight-syncer/'),
      lastModified: getLastModifiedForPaths(['app/phils-weight-syncer/page.tsx']),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
