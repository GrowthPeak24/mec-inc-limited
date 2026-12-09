import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

/** Everything stays crawlable on purpose. The write-only pages (/quote,
 *  /feedback, their thank-you pages, /privacy) and the filtered /portfolio
 *  variants carry a `noindex` meta tag, and a crawler can only read that tag
 *  on a page it is allowed to fetch. A Disallow here would hide the noindex
 *  and leave the bare URL eligible to appear in results. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
