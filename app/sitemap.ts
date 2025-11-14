import type { MetadataRoute } from 'next';
import { articles } from '@/data/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'http://localhost:3000';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/haqqinda`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/meqaleler`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/axtaris`, changeFrequency: 'monthly', priority: 0.4 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/meqaleler/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: 'yearly',
    priority: 0.8,
  }));

  const tagSet = Array.from(new Set(articles.flatMap((a) => a.tags)));
  const tagRoutes: MetadataRoute.Sitemap = tagSet.map((t) => ({
    url: `${base}/teq/${encodeURIComponent(t)}`,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [...staticRoutes, ...articleRoutes, ...tagRoutes];
}
