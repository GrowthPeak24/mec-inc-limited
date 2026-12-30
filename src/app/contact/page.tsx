import type { Metadata } from 'next';
import { Section } from '@/components/ui/Section';
import { ContactForm } from '@/components/contact/ContactForm';
import { SITE } from '@/lib/site';
import { OG_IMAGES } from '@/lib/seo/og';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact MEC Inc. for corporate event production, brand activation and bespoke catering in Kingston, Jamaica. Call 876-565-8200 or start a scoped brief.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', images: OG_IMAGES },
};

const OPEN_MAPS = `https://www.google.com/maps/search/?api=1&query=${SITE.geo.latitude},${SITE.geo.longitude}`;
const MAP_LABEL = `Map showing ${SITE.address.street}, ${SITE.address.locality}`;

/* OpenStreetMap embed: keyless, so it works without a Google/Mapbox account.
   bbox is a ~0.008deg box around SITE.geo, derived rather than hardcoded so a
   corrected coordinate (plan risk #3) updates the map automatically.
   Requires frame-src for openstreetmap.org in the next.config.ts CSP. */
const MAP_SPAN = 0.008;
const MAP_BBOX = [
  SITE.geo.longitude - MAP_SPAN,
  SITE.geo.latitude - MAP_SPAN,
  SITE.geo.longitude + MAP_SPAN,
  SITE.geo.latitude + MAP_SPAN,
]
  .map((n) => n.toFixed(6))
  .join(',');
const MAP_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=${MAP_BBOX}&layer=mapnik&marker=${SITE.geo.latitude},${SITE.geo.longitude}`;

export default function ContactPage() {
  return (
    <Section size="md">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:grid-rows-[auto_1fr] lg:gap-y-8">
        <div>
          <p className="eyebrow text-[var(--color-sapphire)]">
            Contact
          </p>
          <h1 className="mt-3 font-[var(--font-display)] text-3xl font-semibold text-[var(--color-ink)] md:text-4xl">
            Let&rsquo;s build something worth remembering.
          </h1>
          <p className="mt-4 text-base text-[var(--color-ink)]/70">
            For scoped briefs, the four-step{' '}
            <a href="/quote" className="underline underline-offset-2">
              proposal request
            </a>{' '}
            gets you a response fastest. For everything else, use the form or call
            us directly.
          </p>

          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="meta-label text-[var(--color-ink)]/70">
                Phone
              </dt>
              <dd className="mt-1">
                <a
                  href={SITE.tel.href}
                  className="text-base font-medium text-[var(--color-ink)] hover:text-[var(--color-sapphire)]"
                >
                  {SITE.tel.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="meta-label text-[var(--color-ink)]/70">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-base font-medium text-[var(--color-ink)] hover:text-[var(--color-sapphire)]"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="meta-label text-[var(--color-ink)]/70">
                Office
              </dt>
              <dd className="mt-1 text-base text-[var(--color-ink)]">
                {SITE.address.street}
                <br />
                {SITE.address.locality}, {SITE.address.countryName}
              </dd>
            </div>
            <div>
              <dt className="meta-label text-[var(--color-ink)]/70">
                Hours
              </dt>
              <dd className="mt-1 text-base text-[var(--color-ink)]">
                Monday &ndash; Friday, 9:00 &ndash; 17:00 (AST)
              </dd>
            </div>
          </dl>
        </div>

        {/* Before the map in the source, so phones reach the form first. */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm />
        </div>

        <div>
          <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-line-ink)]">
            <iframe
              title={MAP_LABEL}
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[16/9] w-full border-0 bg-[linear-gradient(135deg,var(--color-sand),var(--color-sand-2))]"
            />
            <a
              href={OPEN_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between border-t border-[var(--color-line-ink)] bg-[var(--color-paper)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-sand)]"
            >
              Open in Maps
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M14 5h5v5M19 5l-9 9M5 5v14h14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </Section>
  );
}
