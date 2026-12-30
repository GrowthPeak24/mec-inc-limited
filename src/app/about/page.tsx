import type { Metadata } from 'next';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PageHero } from '@/components/ui/PageHero';
import { ProofStrip } from '@/components/home/ProofStrip';
import { QuoteCTA } from '@/components/home/QuoteCTA';
import { Reveal } from '@/components/ui/Reveal';
import { MediaImage } from '@/components/ui/MediaImage';
import teamImg from '@/assets/media/about/01-team-in-action.avif';
import { SITE } from '@/lib/site';
import { OG_IMAGES } from '@/lib/seo/og';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Owner-operated full-service marketing agency and event production company in Kingston, Jamaica. More than a decade of integrated delivery for enterprise brands.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about', images: OG_IMAGES },
};

const TIMELINE = [
  { year: '2014', title: 'Founded in Kingston', body: 'MEC opens with a client roster built around live experiences and integrated marketing.' },
  { year: '2016', title: 'First enterprise mandates', body: 'Wins recurring engagements with anchor Jamaican brands and financial institutions.' },
  { year: '2019', title: 'Catering pillar formalised', body: 'Bespoke catering becomes an in-house discipline. No more sub-contracting the menu.' },
  { year: '2022', title: 'Full-service production', body: 'Stage, booth build and technical production consolidated in-house for zero-handoff delivery.' },
  { year: '2026', title: 'Still one team', body: 'More than a decade of delivery for NCB, Wisynco, Scotiabank, Nestlé, LASCO and more. Still owner-operated.' },
] as const;

const APPROACH = [
  { title: 'One accountable producer', body: 'Every engagement gets a single senior producer across all three pillars, not a hand-off between departments.' },
  { title: 'Scoping in the open', body: 'Line-item estimates with inclusions, exclusions and options. Never a lump-sum number that has to be trusted on faith.' },
  { title: 'Measured against the brief', body: 'Every project is instrumented against the KPIs agreed at brief, so the spend is defensible after the event.' },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        aside={
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-ink-2)] ring-1 ring-inset ring-[var(--color-line)]">
            <MediaImage
              media={{ src: teamImg, alt: 'Conference session in progress at an NCB Capital Markets event produced by MEC Inc.' }}
              fill
              sizes="(min-width: 1024px) 40vw, 0px"
              className="object-cover"
            />
          </div>
        }
      >
        <Reveal>
          <SectionHeading
            as="h1"
            eyebrow="About MEC Inc."
            title="Marketing, Events and Catering, delivered as one integrated craft."
            intro={`${SITE.legalName} has spent more than a decade delivering for the brands that set the bar in Jamaican enterprise. We stay small and owner-operated on purpose, so every engagement gets the seniority it was sold on.`}
            tone="paper"
          />
        </Reveal>
      </PageHero>

      <Section tone="sand">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl lg:col-span-5">
              More than a decade of delivery, one accountable team.
            </h2>
            <div className="lg:col-span-7">
              <p className="max-w-2xl text-lg leading-relaxed text-[var(--color-ink)]/75">
                MEC was built on the premise that marketing, events and catering are one craft in
                practice. Separating them across three vendors is where enterprise programmes
                go wrong. We coordinate the whole delivery under a single producer, so the client
                brief travels intact from concept to strike.
              </p>
              <dl className="mt-10 grid gap-x-6 gap-y-4 border-t border-[var(--color-line-ink)] pt-6 sm:grid-cols-3">
                <div>
                  <dt className="meta-label text-[var(--color-ink)]/70">Founded</dt>
                  <dd className="mt-1 text-2xl font-semibold text-[var(--color-sapphire)]">{SITE.founded}</dd>
                </div>
                <div>
                  <dt className="meta-label text-[var(--color-ink)]/70">Base</dt>
                  <dd className="mt-1 text-2xl font-semibold text-[var(--color-sapphire)]">Kingston</dd>
                </div>
                <div>
                  <dt className="meta-label text-[var(--color-ink)]/70">Served</dt>
                  <dd className="mt-1 text-2xl font-semibold text-[var(--color-sapphire)]">Caribbean</dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section tone="paper">
        <Reveal>
          <SectionHeading title="Five moments since 2014." />
        </Reveal>
        {/* One rule with the years hung off it, instead of five bordered cards. */}
        <Reveal stagger>
          <ol className="stagger mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
            {TIMELINE.map((t) => (
              <li key={t.year} className="relative border-t border-[var(--color-ink)]/25 pt-6">
                <span
                  aria-hidden
                  className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-[var(--color-sapphire)]"
                />
                <span className="eyebrow text-[var(--color-sapphire)]">{t.year}</span>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-[var(--color-ink)]">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-ink)]/70">{t.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section tone="sand">
        <Reveal>
          <SectionHeading eyebrow="Approach" title="How we operate." />
        </Reveal>
        <Reveal stagger>
          <div className="stagger mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {APPROACH.map((a) => (
              <div key={a.title} className="border-t border-[var(--color-ink)]/25 pt-6">
                <h3 className="text-xl font-semibold tracking-tight text-[var(--color-ink)]">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink)]/70">{a.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <ProofStrip />
      <QuoteCTA />
    </>
  );
}
