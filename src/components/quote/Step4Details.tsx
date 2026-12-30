'use client';
import { useFormContext } from 'react-hook-form';
import type { QuoteInput } from '@/lib/schema/quote';
import { HEAR_ABOUT_OPTIONS } from '@/content/quote-options';
import { FieldError, inputCls, invalidProps } from '@/components/ui/Field';
import { ReviewSummary } from './ReviewSummary';

/** Coerce `<option value="">` placeholder to `undefined` so
 *  `z.enum(...).optional()` accepts an unset field. */
const emptyToUndef = { setValueAs: (v: unknown) => (v === '' ? undefined : v) };

export function Step4Details({ onEdit }: { onEdit: (step: 1 | 2 | 3) => void }) {
  const {
    register,
    formState: { errors },
  } = useFormContext<QuoteInput>();

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow text-[var(--color-ink)]/70">
          Step 4 of 4
        </p>
        <h2 className="mt-2 font-[var(--font-display)] text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">
          Your details
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[var(--color-ink)]/70">
          We&rsquo;ll reply within one business day with next steps and availability.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
              Company / organisation <span className="text-[var(--color-danger)]">*</span>
            </span>
            <input
              type="text"
              autoComplete="organization"
              aria-required
              className={inputCls}
              {...register('company')}
              {...invalidProps('company', errors.company?.message)}
            />
          </label>
          <FieldError name="company">{errors.company?.message}</FieldError>
        </div>

        <div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
              Your name <span className="text-[var(--color-danger)]">*</span>
            </span>
            <input
              type="text"
              autoComplete="name"
              aria-required
              className={inputCls}
              {...register('contactName')}
              {...invalidProps('contactName', errors.contactName?.message)}
            />
          </label>
          <FieldError name="contactName">{errors.contactName?.message}</FieldError>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
            Role / title
          </span>
          <input type="text" autoComplete="organization-title" className={inputCls} {...register('role')} />
        </label>

        <div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
              Work email <span className="text-[var(--color-danger)]">*</span>
            </span>
            <input
              type="email"
              autoComplete="email"
              aria-required
              className={inputCls}
              {...register('email')}
              {...invalidProps('email', errors.email?.message)}
            />
          </label>
          <FieldError name="email">{errors.email?.message}</FieldError>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
            Phone (optional)
          </span>
          <input type="tel" autoComplete="tel" className={inputCls} {...register('phone')} />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
            How did you hear about us?
          </span>
          <select className={inputCls} {...register('hearAbout', emptyToUndef)}>
            <option value="">Select&hellip;</option>
            {HEAR_ABOUT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Honeypot — CSS-hidden but not display:none so bots that skip hidden fields still fill it. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </label>
      </div>

      <ReviewSummary onEdit={onEdit} />

      <div>
        <label className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-line-ink)] bg-[var(--color-sand)] p-4">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-line-ink)] text-[var(--color-ink)]"
            aria-required
            {...register('consent')}
            {...invalidProps('consent', errors.consent?.message)}
          />
          <span className="text-sm text-[var(--color-ink)]">
            I consent to MEC Inc. contacting me about this enquiry and handling my
            details per the{' '}
            <a
              href="/privacy"
              target="_blank"
              rel="noopener"
              className="underline underline-offset-2"
            >
              privacy notice<span className="sr-only"> (opens in a new tab)</span>
            </a>
            . <span className="text-[var(--color-danger)]">*</span>
          </span>
        </label>
        <FieldError name="consent">{errors.consent?.message}</FieldError>
      </div>
    </div>
  );
}
