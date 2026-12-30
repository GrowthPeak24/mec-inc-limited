'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { submitQuote } from '@/actions/quote';
import { FieldError, focusFirstInvalid, inputCls, invalidProps } from '@/components/ui/Field';

type Status =
  | { kind: 'idle' }
  | { kind: 'error'; message: string; fields?: Record<string, string[]> }
  | { kind: 'ok'; reference: string };

/** Progressive-enhancement wrapper around the same Server Action the
 *  Quote Builder uses. Falls back to a native form submit if JS never
 *  hydrates (see /contact/thank-you handling on the server side). */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [isPending, startTransition] = useTransition();
  const mountedAtRef = useRef<number>(Date.now());
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  // After a rejected submit, take the user to the first field that failed.
  useEffect(() => {
    if (status.kind === 'error') focusFirstInvalid(formRef.current);
  }, [status]);

  const fieldErr = (name: string) =>
    status.kind === 'error' ? status.fields?.[name]?.[0] : undefined;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    // Build a payload matching the shared schema. Contact form is a
    // reduced surface, so defaults fill the rest.
    const payload = {
      services: ['strategic-marketing' as const],
      primaryService: 'strategic-marketing' as const,
      dateFlexible: true,
      productionNeeds: [],
      company: String(fd.get('company') ?? ''),
      contactName: String(fd.get('contactName') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      notes: String(fd.get('notes') ?? ''),
      consent: fd.get('consent') === 'on' || fd.get('consent') === 'true',
      website: String(fd.get('website') ?? ''),
      formStartedAt: mountedAtRef.current,
    };
    startTransition(async () => {
      try {
        const result = await submitQuote(payload, 'contact');
        if (!result.ok) {
          setStatus({ kind: 'error', message: result.error, fields: result.fieldErrors });
          return;
        }
        setStatus({ kind: 'ok', reference: result.reference });
        form.reset();
      } catch {
        setStatus({
          kind: 'error',
          message:
            'Your message didn\u2019t send. Check your connection and try again, or email mecincja@gmail.com.',
        });
      }
    });
  }

  if (status.kind === 'ok') {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-lg)] border border-[var(--color-line-ink)] bg-[var(--color-sand)] p-8 text-center"
      >
        <h3 className="font-[var(--font-display)] text-xl font-semibold text-[var(--color-ink)]">
          Message received.
        </h3>
        <p className="mt-2 text-sm text-[var(--color-ink)]/70">
          We&rsquo;ll reply within one business day. Reference:{' '}
          <span className="font-mono font-semibold">{status.reference}</span>
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-5"
      // JS-off fallback: post directly to a mailto link. Not perfect but
      // beats a broken form.
      action={`mailto:mecincja@gmail.com`}
      method="post"
      encType="text/plain"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
              Company <span className="text-[var(--color-danger)]">*</span>
            </span>
            <input
              name="company" required
              autoComplete="organization"
              className={inputCls}
              {...invalidProps('company', fieldErr('company'))}
            />
          </label>
          <FieldError name="company">{fieldErr('company')}</FieldError>
        </div>
        <div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
              Your name <span className="text-[var(--color-danger)]">*</span>
            </span>
            <input
              name="contactName" required
              autoComplete="name"
              className={inputCls}
              {...invalidProps('contactName', fieldErr('contactName'))}
            />
          </label>
          <FieldError name="contactName">{fieldErr('contactName')}</FieldError>
        </div>
        <div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
              Work email <span className="text-[var(--color-danger)]">*</span>
            </span>
            <input
              name="email" type="email" required
              autoComplete="email"
              className={inputCls}
              {...invalidProps('email', fieldErr('email'))}
            />
          </label>
          <FieldError name="email">{fieldErr('email')}</FieldError>
        </div>
        <div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
              Phone
            </span>
            <input
              name="phone" type="tel"
              autoComplete="tel"
              className={inputCls}
              {...invalidProps('phone', fieldErr('phone'))}
            />
          </label>
          <FieldError name="phone">{fieldErr('phone')}</FieldError>
        </div>
      </div>

      <div>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
            How can we help? <span className="text-[var(--color-danger)]">*</span>
          </span>
          <textarea
            name="notes"
            required
            rows={5}
            maxLength={1200}
            className={inputCls}
            {...invalidProps('notes', fieldErr('notes'))}
          />
        </label>
        <FieldError name="notes">{fieldErr('notes')}</FieldError>
      </div>

      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-line-ink)]"
            {...invalidProps('consent', fieldErr('consent'))}
          />
          <span className="text-sm text-[var(--color-ink)]">
            I consent to MEC Inc. contacting me about this enquiry.{' '}
            <span className="text-[var(--color-danger)]">*</span>
          </span>
        </label>
        <FieldError name="consent">{fieldErr('consent')}</FieldError>
      </div>

      {status.kind === 'error' && (
        <p
          role="alert"
          className="rounded-[var(--radius-md)] border border-[var(--color-danger-line)] bg-[var(--color-danger-surface)] px-4 py-3 text-sm text-[var(--color-danger)]"
        >
          {status.message}
        </p>
      )}

      <div className="flex items-center justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-2.5 text-sm font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-ink-2)] disabled:opacity-60"
        >
          {isPending ? 'Sending\u2026' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
