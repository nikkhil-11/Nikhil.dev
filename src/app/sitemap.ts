import type { MetadataRoute } from 'next';

import { site } from '@/data/site';
import { caseStudySlugs } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: site.url, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...caseStudySlugs.map((slug) => ({
      url: `${site.url}/projects/${slug}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
