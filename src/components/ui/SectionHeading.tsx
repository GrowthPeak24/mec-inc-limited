import type { ReactNode } from 'react';
import { clsx } from '@/lib/clsx';
import { Eyebrow } from './Eyebrow';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'ink',
  align = 'left',
  id,
  className,
  as: Heading = 'h2',
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'ink' | 'paper';
  align?: 'left' | 'center';
  id?: string;
  className?: string;
  /** Use `h1` for the single page title; every other heading stays `h2`. */
  as?: 'h1' | 'h2';
}) {
  return (
    <header
      className={clsx(
        'flex max-w-3xl flex-col gap-4',
        align === 'center' && 'mx-auto text-center items-center',
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <Heading
        id={id}
        className={clsx(
          'text-3xl leading-[1.1] md:text-4xl lg:text-5xl font-semibold',
          tone === 'paper' ? 'text-[var(--color-paper)]' : 'text-[var(--color-ink)]',
        )}
      >
        {title}
      </Heading>
      {intro && (
        <p
          className={clsx(
            'text-base md:text-lg leading-relaxed max-w-2xl',
            tone === 'paper' ? 'text-[var(--color-paper)]/75' : 'text-[var(--color-ink)]/70',
          )}
        >
          {intro}
        </p>
      )}
    </header>
  );
}
