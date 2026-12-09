import { SITE } from '@/lib/site';

/** Share image for pages whose own `openGraph` object replaces the layout's.
 *  Next only attaches the file-based `opengraph-image` to a segment that does
 *  not define `openGraph` itself, so those pages must name it explicitly. */
export const OG_IMAGES = [
  {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: `${SITE.name}: marketing, events and catering in Jamaica`,
  },
];
