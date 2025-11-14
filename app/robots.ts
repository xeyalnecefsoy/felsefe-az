import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = 'http://localhost:3000';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
