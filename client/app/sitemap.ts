import { MetadataRoute } from 'next';
import { SITE_URL as baseUrl } from './lib/seo';


const staticRoutes: { path: string; priority: number; changefreq: MetadataRoute.Sitemap[0]['changeFrequency'] }[] = [
  { path: '', priority: 1.0, changefreq: 'weekly' },
  { path: '/paslaugos', priority: 0.9, changefreq: 'weekly' },
  { path: '/galerija', priority: 0.7, changefreq: 'monthly' },
];


const serviceSlugs = [
  'diagnostika',
  '3d-ratu-suvedimas',
  'tepalu-keitimas',
  'vaziuokles-remontas',
  'stabdziu-remontas',
  'kebulo-remontas',
  'zibintu-remontas',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const LAST_MODIFIED = new Date('2026-11-30');

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changefreq,
    priority: route.priority,
  }));

  const serviceEntries: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${baseUrl}/paslaugos/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticEntries, ...serviceEntries];
}
