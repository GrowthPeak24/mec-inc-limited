'use client';
import { useFormContext } from 'react-hook-form';
import type { QuoteInput } from '@/lib/schema/quote';
import {
  SERVICE_OPTIONS,
  EVENT_TYPE_OPTIONS,
  ATTENDEE_BAND_OPTIONS,
  BUDGET_BAND_OPTIONS,
  PRODUCTION_NEEDS_OPTIONS,
  THEME_OPTIONS,
  CATERING_STYLE_OPTIONS,
} from '@/content/quote-options';

type Options = readonly { value: string; label: string }[];
type EditableStep = 1 | 2 | 3;

const labelOf = (opts: Options, value: string | null | undefined) =>
  value ? (opts.find((o) => o.value === value)?.label ?? value) : undefined;

const labelsOf = (opts: Options, values: readonly string[] | undefined) =>
  values?.map((v) => labelOf(opts, v)).join(', ') || undefined;

/** Everything answered so far, grouped by the step that owns it. Blank answers
 *  collapse into one line, so a short brief doesn't read as a list of gaps. */
export function ReviewSummary({ onEdit }: { onEdit: (step: EditableStep) => void }) {
  const { watch } = useFormContext<QuoteInput>();
  const v = watch();
  const wantsCatering = v.services?.includes('bespoke-catering');

  const groups: { step: EditableStep; title: string; rows: [string, string | undefined][] }[] = [
    {
      step: 1,
      title: 'Services',
      rows: [
        ['Services', labelsOf(SERVICE_OPTIONS, v.services)],
        ['Primary need', labelOf(SERVICE_OPTIONS, v.primaryService)],
      ],
    },
    {
      step: 2,
      title: 'Scale',
      rows: [
        ['Event type', labelOf(EVENT_TYPE_OPTIONS, v.eventType)],
        ['Attendees', labelOf(ATTENDEE_BAND_OPTIONS, v.attendeeCount)],
        ['Date', v.eventDate || (v.dateFlexible ? 'Flexible' : undefined)],
        ['Location', v.location?.trim() || undefined],
        ['Budget', labelOf(BUDGET_BAND_OPTIONS, v.budgetBand)],
        ['Production', labelsOf(PRODUCTION_NEEDS_OPTIONS, v.productionNeeds)],
      ],
    },
    {
      step: 3,
      title: 'Concept',
      rows: [
        ['Theme', labelOf(THEME_OPTIONS, v.themePreference)],
        [
          'Catering',
          wantsCatering ? labelOf(CATERING_STYLE_OPTIONS, v.cateringStyle) : 'Not part of this brief',
        ],
        ['Success looks like', v.objectives?.trim() || undefined],
        ['Anything else', v.notes?.trim() || undefined],
        ['Design upload', v.designUploadUrl ? 'Attached' : undefined],
      ],
    },
  ];

  return (
    <section
      aria-labelledby="review-heading"
      className="rounded-[var(--radius-md)] border border-[var(--color-line-ink)] bg-[var(--color-paper)] p-5"
    >
      <h3 id="review-heading" className="text-base font-semibold text-[var(--color-ink)]">
        Review your brief
      </h3>
      {groups.map(({ step, title, rows }) => {
        const blank = rows.filter(([, val]) => !val).map(([k]) => k.toLowerCase());
        return (
          <div key={step} className="mt-4 border-t border-[var(--color-line-ink)] pt-4">
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-sm font-semibold text-[var(--color-ink)]">{title}</h4>
              <button
                type="button"
                onClick={() => onEdit(step)}
                className="-my-2 -mr-2 px-2 py-2 text-sm font-medium text-[var(--color-sapphire)] underline underline-offset-4 hover:text-[var(--color-ink)]"
              >
                Edit<span className="sr-only"> {title.toLowerCase()}</span>
              </button>
            </div>
            <dl className="mt-2 space-y-2 text-sm">
              {rows.map(([k, val]) =>
                val ? (
                  <div key={k} className="grid gap-x-4 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-[var(--color-ink)]/70">{k}</dt>
                    <dd className="whitespace-pre-line [overflow-wrap:anywhere] text-[var(--color-ink)]">
                      {val}
                    </dd>
                  </div>
                ) : null,
              )}
            </dl>
            {blank.length > 0 && (
              <p className="mt-2 text-sm text-[var(--color-ink)]/70">
                Left blank: {blank.join(', ')}. We can cover this when we talk.
              </p>
            )}
          </div>
        );
      })}
    </section>
  );
}
