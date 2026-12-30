import Link from 'next/link';
import type { CaseStudy } from '@/types/content';
import { MediaImage } from '@/components/ui/MediaImage';

export function NextCaseStudy({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className="group relative block overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-ink-2)] text-[var(--color-paper)]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <MediaImage
          media={study.hero}
          fill
          sizes="100vw"
          className="object-cover opacity-60 transition-transform duration-[var(--duration-image-zoom)] ease-out-soft group-hover:scale-[var(--scale-image-zoom)] group-hover:opacity-70"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-ink)] via-[var(--color-ink)]/80 to-[var(--color-ink)]/45 md:via-[var(--color-ink)]/60 md:to-transparent"
        />
      </div>
      {/* In flow, not absolute: the text sets the height, so it can never clip. */}
      <div className="relative flex min-h-[16rem] flex-col justify-center p-8 md:aspect-[21/8] md:min-h-0 md:p-14">
        <p className="eyebrow text-[var(--color-accent-on-dark)]">
          Next case study
        </p>
        <h3 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight md:text-4xl">
          {study.title}
        </h3>
        <p className="mt-3 max-w-2xl text-sm text-[var(--color-paper)]/75 md:text-base">
          {study.summary}
        </p>
      </div>
    </Link>
  );
}
