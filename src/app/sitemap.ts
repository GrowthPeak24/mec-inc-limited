import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { CASE_STUDIES } from '@/content/case-studies';
import { SERVICE_CATEGORIES } from '@/content/service-categories';

/** No `lastModified`: content is hardcoded, so there is no real per-page edit
 *  date, and stamping every URL with the build time teaches Google to ignore
 *  the field. Add dates here only once a page has a genuine one. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`,          changeFrequency: 'monthly', priority: 1.0 },
    { url: `${base}/about`,     changeFrequency: 'yearly',  priority: 0.7 },
    { url: `${base}/services`,  changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/portfolio`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/contact`,   changeFrequency: 'yearly',  priority: 0.6 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = SERVICE_CATEGORIES.map((c) => ({
    url: `${base}/services/${c.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((c) => ({
    url: `${base}/portfolio/${c.slug}`,
    changeFrequency: 'yearly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...caseStudyRoutes];
}
