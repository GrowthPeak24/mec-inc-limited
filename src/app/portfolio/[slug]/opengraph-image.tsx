import { ImageResponse } from 'next/og';
import { CASE_STUDIES } from '@/content/case-studies';
import { SITE } from '@/lib/site';

/** Per-case-study share card. Text only: the case-study heroes are AVIF, which
 *  the image renderer can't embed and several link-preview crawlers can't show. */
export const alt = `${SITE.name} case study`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ slug: s.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  const title = study?.title ?? 'Selected work';
  const meta = study ? `${study.client} · ${study.year}` : 'Case study';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0A0E1A',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 4, color: '#5B93FF' }}>
          CASE STUDY
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 30, color: '#ffffffb3', marginBottom: 20 }}>
            {meta}
          </div>
          <div style={{ display: 'flex', fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 34, fontWeight: 600 }}>{SITE.name}</div>
      </div>
    ),
    size,
  );
}
