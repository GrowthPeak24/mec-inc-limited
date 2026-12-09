import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

/** Site-wide share card. JPEG/PNG on purpose: the page heroes are AVIF, which
 *  Facebook, WhatsApp and LinkedIn often refuse to render in link previews. */
export const alt = `${SITE.name}: marketing, events and catering in Jamaica`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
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
          KINGSTON, JAMAICA
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, lineHeight: 1.08 }}>
            Marketing, events and catering for Jamaican brands.
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 600 }}>{SITE.name}</div>
          <div style={{ display: 'flex', fontSize: 26, color: '#ffffffb3' }}>One accountable team</div>
        </div>
      </div>
    ),
    size,
  );
}
