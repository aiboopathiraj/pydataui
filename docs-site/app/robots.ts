import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://aiboopathiraj.github.io/pydataui/sitemap.xml',
    host: 'https://aiboopathiraj.github.io/pydataui/',
  };
}
