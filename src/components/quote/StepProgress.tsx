'use client';
import { clsx } from '@/lib/clsx';

const STEP_LABELS = ['Service', 'Scale', 'Concept', 'Details'] as const;

type Step = 1 | 2 | 3 | 4;

/** Finished steps are buttons back to that step; later ones are plain text,
 *  because each step has to pass its own checks first. */
export function StepProgress({
  current,
  onSelect,
}: {
  current: Step;
  onSelect: (step: Step) => void;
}) {
  return (
    <ol
      className="flex items-center gap-3 md:gap-4"
      aria-label="Proposal request progress"
    >
      {STEP_LABELS.map((label, i) => {
        const step = (i + 1) as Step;
        const active = step === current;
        const done = step < current;
        const marker = (
          <>
            <span
              className={clsx(
                'grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors',
                done
                  ? 'bg-[var(--color-sapphire)] text-[var(--color-paper)]'
                  : active
                    ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
                    : 'bg-[var(--color-sand-2)] text-[var(--color-ink)]/75',
              )}
            >
              {done ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M5 12l4 4 10-10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                step
              )}
            </span>
            {/* Phones have room for one label, so they show the current step's. */}
            <span
              className={clsx(
                'text-sm font-medium',
                active
                  ? 'text-[var(--color-ink)]'
                  : 'sr-only text-[var(--color-ink)]/70 md:not-sr-only',
              )}
            >
              {label}
            </span>
          </>
        );
        return (
          <li
            key={label}
            className="flex flex-1 items-center gap-3"
            aria-current={active ? 'step' : undefined}
          >
            {done ? (
              <button
                type="button"
                onClick={() => onSelect(step)}
                className="-m-2 flex shrink-0 items-center gap-3 rounded-full p-2 underline-offset-4 hover:underline"
              >
                <span className="sr-only">Go back to</span>
                {marker}
              </button>
            ) : (
              marker
            )}
            {i < STEP_LABELS.length - 1 && (
              <span
                aria-hidden
                className={clsx(
                  'h-px flex-1 transition-colors',
                  done ? 'bg-[var(--color-sapphire)]' : 'bg-[var(--color-line-ink)]',
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
