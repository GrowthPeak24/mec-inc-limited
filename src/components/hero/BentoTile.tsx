import type { MediaRef } from '@/types/content';
import { MediaImage } from '@/components/ui/MediaImage';
import { FrostedBadge } from './FrostedBadge';
import { clsx } from '@/lib/clsx';

type Props = {
  media: MediaRef;
  label: string;
  caption: string;
  href?: string;
  /** LCP tiles set this — max 3 across the whole page. */
  priority?: boolean;
  className?: string;
  /** Passed through to next/image so srcset resolution matches slot width. */
  sizes: string;
};

/** One rectangle in the hero bento. Owns its own image, badge and
 *  caption. Parent decides grid position / aspect ratio via className.
 *  The scrim belongs to the caption block, not the tile, so it always starts
 *  above the first line of text however tall the tile or long the caption. */
export function BentoTile({
  media,
  label,
  caption,
  href,
  priority,
  className,
  sizes,
}: Props) {
  const Wrapper = href ? 'a' : 'div';
  return (
    <Wrapper
      {...(href ? { href } : {})}
      className={clsx(
        'group relative block overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-ink-2)]',
        'ring-1 ring-inset ring-[var(--color-line)] transition-[box-shadow,transform] duration-[var(--duration-card)] ease-out-soft',
        href && 'hover:ring-[var(--color-sapphire)]/40 hover:shadow-lift',
        className,
      )}
    >
      <MediaImage
        media={media}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-[var(--duration-image-zoom)] ease-out-soft group-hover:scale-[var(--scale-image-zoom)]"
      />
      <div className="absolute inset-0 flex flex-col justify-between">
        <div className="p-4 pb-0 md:p-6 md:pb-0">
          <FrostedBadge>{label}</FrostedBadge>
        </div>
        {/* 65% black at the top line of text keeps white at 4.5:1 or better even
            over a white tablecloth. The padding above it is the fade. */}
        <div className="bg-gradient-to-t from-black/85 via-black/65 via-75% to-transparent p-4 pt-12 md:p-6 md:pt-16">
          <p className="max-w-[26ch] text-base font-medium leading-snug text-white sm:text-lg md:text-xl">
            {caption}
          </p>
          {href && (
            <span
              aria-hidden
              className="mt-3 inline-flex items-center gap-1.5 eyebrow text-white/0 transition-colors duration-[var(--duration-card)] group-hover:text-white/85 group-focus-visible:text-white/85 [@media(hover:none)]:text-white/85"
            >
              View
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="nudge">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
        </div>
      </div>
    </Wrapper>
  );
}
