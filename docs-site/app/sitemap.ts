import type { MetadataRoute } from 'next';
import { flatNav } from '@/content/nav';

const origin = 'https://aiboopathiraj.github.io/pydataui';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${origin}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    ...flatNav.map((item) => ({
      url: `${origin}${item.href}/`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: item.href === '/docs/getting-started' ? 0.9 : 0.8,
    })),
  ];
}
