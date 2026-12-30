import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Case studies' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export default function NotFound() {
  return (
    <PageHero>
      <SectionHeading
        as="h1"
        title="We can’t find that page."
        intro="The address may have a typo, or the page may have moved. Try one of these instead."
        tone="paper"
      />
      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex min-h-11 items-center font-medium text-[var(--color-accent-on-dark)] underline underline-offset-4 hover:text-[var(--color-paper)]"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button href="/" size="lg">
          Back to home
        </Button>
      </div>
    </PageHero>
  );
}
