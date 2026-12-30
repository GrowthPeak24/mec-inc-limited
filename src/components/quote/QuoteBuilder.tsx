'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { FormProvider, useForm, type DefaultValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { quoteSchema, STEP_FIELDS, type QuoteInput } from '@/lib/schema/quote';

/** RHF wants the *input* shape for `defaultValues` (where zod defaults
 *  may still be undefined), but our field-registration types use the
 *  *output* shape. Split them explicitly. */
type QuoteFormInput = z.input<typeof quoteSchema>;
import { submitQuote } from '@/actions/quote';
import { SERVICE_OPTIONS } from '@/content/quote-options';
import { focusFirstInvalid, prefersReducedMotion } from '@/components/ui/Field';
import { StepProgress } from './StepProgress';
import { StepNav } from './StepNav';
import { Step1Service } from './Step1Service';
import { Step2Scale } from './Step2Scale';
import { Step3Concept } from './Step3Concept';
import { Step4Details } from './Step4Details';

type Step = 1 | 2 | 3 | 4;
const STEP_TITLES: Record<Step, string> = {
  1: 'Step 1 of 4: Services',
  2: 'Step 2 of 4: Event & campaign scale',
  3: 'Step 3 of 4: Concept & direction',
  4: 'Step 4 of 4: Your details',
};

/** Names used in the summary banner; must match the on-screen labels. */
const FIELD_LABELS: Partial<Record<string, string>> = {
  services: 'Services required',
  primaryService: 'Primary need',
  eventDate: 'Preferred date',
  cateringStyle: 'Catering style',
  company: 'Company / organisation',
  contactName: 'Your name',
  email: 'Work email',
  consent: 'Consent',
};

function errorSummary(fields: readonly string[]) {
  // With no service picked the primary need can't be answered yet, so asking
  // for it as well would only confuse.
  const relevant = fields.filter(
    (f) => !(f === 'primaryService' && fields.includes('services')),
  );
  const labels = relevant.map((f) => FIELD_LABELS[f]).filter(Boolean);
  return labels.length
    ? `Please check: ${labels.join(', ')}.`
    : 'Please check the highlighted fields before continuing.';
}

const DEFAULT_VALUES: DefaultValues<QuoteFormInput> = {
  services: [],
  productionNeeds: [],
  dateFlexible: false,
  consent: undefined,
  website: '',
};

/** The draft lives in sessionStorage: it survives a reload or a detour to
 *  another page, and is gone when the tab closes, so contact details don't
 *  linger on a shared computer. */
const DRAFT_KEY = 'mec-quote-draft';

function readDraft(): { step: Step; values: Partial<QuoteFormInput> } | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw) as { step?: unknown; values?: unknown };
    if (typeof d.values !== 'object' || d.values === null) return null;
    const step = [1, 2, 3, 4].includes(d.step as number) ? (d.step as Step) : 1;
    return { step, values: d.values as Partial<QuoteFormInput> };
  } catch {
    return null;
  }
}

function writeDraft(step: Step, values: QuoteFormInput) {
  try {
    // Consent has to be given afresh each time, and the honeypot is not an answer.
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ step, values: { ...values, consent: undefined, website: '' } }),
    );
  } catch {
    // Storage blocked or full: the form still works, just without a draft.
  }
}

function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing to clear if storage is blocked.
  }
}

export function QuoteBuilder() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const topRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const mountedAtRef = useRef<number>(Date.now());
  const stepRef = useRef<Step>(1);
  /** True only when the user changed step, so the first paint never scrolls. */
  const stepMovedRef = useRef(false);
  /** Set by a rejected step; cleared once focus reaches the first error. */
  const revealErrorsRef = useRef(false);

  const methods = useForm<QuoteFormInput, unknown, QuoteInput>({
    resolver: zodResolver(quoteSchema),
    mode: 'onTouched',
    // focusFirstInvalid does this instead, clear of the sticky header.
    shouldFocusError: false,
    defaultValues: DEFAULT_VALUES,
  });

  // Read `errors` so this component re-renders when they change. React Hook Form
  // publishes them after the submit handler returns, so focusing from the handler
  // or an animation frame can run before any field is marked invalid.
  const { errors } = methods.formState;
  useEffect(() => {
    if (revealErrorsRef.current && focusFirstInvalid(formRef.current)) {
      revealErrorsRef.current = false;
    }
  }, [errors, submitError]);

  // Restore a draft, and put the start time into the payload for the Server
  // Action's dwell-time check. A draft keeps its ORIGINAL start time: a fresh one
  // would make a quick submit after a reload look like a bot, and the action
  // drops those silently while reporting success.
  useEffect(() => {
    const draft = readDraft();
    if (draft) {
      stepRef.current = draft.step;
      methods.reset({
        ...DEFAULT_VALUES,
        formStartedAt: mountedAtRef.current,
        ...draft.values,
      });
      setStep(draft.step);
    } else {
      methods.setValue('formStartedAt', mountedAtRef.current, {
        shouldValidate: false,
      });
      // Links such as "Request a catering proposal" arrive with ?service=.
      const wanted = new URLSearchParams(window.location.search).get('service');
      const service = SERVICE_OPTIONS.find((o) => o.value === wanted)?.value;
      if (service) methods.setValue('services', [service]);
    }
  }, [methods]);

  // On any edit: save the draft, and clear the aggregated error banner, which
  // would otherwise linger after the fields have been corrected.
  useEffect(() => {
    const sub = methods.watch(() => {
      revealErrorsRef.current = false;
      setSubmitError(null);
      writeDraft(stepRef.current, methods.getValues());
    });
    return () => sub.unsubscribe();
  }, [methods]);

  // When the user changes step, bring the progress bar and the top of the new
  // step into view below the sticky header, then move focus to the step for
  // screen-reader and keyboard users.
  useEffect(() => {
    if (!stepMovedRef.current) return;
    stepMovedRef.current = false;
    requestAnimationFrame(() => {
      const top = topRef.current;
      if (!top) return;
      const y = top.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({
        top: Math.max(0, y),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
      headingRef.current?.focus({ preventScroll: true });
    });
  }, [step]);

  function goTo(next: Step) {
    if (next === stepRef.current) return;
    stepRef.current = next;
    revealErrorsRef.current = false;
    stepMovedRef.current = true;
    setStep(next);
    writeDraft(next, methods.getValues());
  }

  async function handleNext() {
    setSubmitError(null);
    const fields = STEP_FIELDS[step] as unknown as (keyof QuoteFormInput)[];
    const ok = await methods.trigger(fields);
    if (!ok) {
      // Never fail silently — surface which fields are blocking the advance.
      setSubmitError(errorSummary(fields.filter((f) => methods.getFieldState(f).invalid)));
      revealErrorsRef.current = true;
      return;
    }
    goTo(Math.min(4, step + 1) as Step);
  }

  function goBackTo(target: Step) {
    setSubmitError(null);
    goTo(target);
  }

  const onSubmit = methods.handleSubmit(
    (data) => {
      setSubmitError(null);
      startTransition(async () => {
        try {
          const result = await submitQuote(data, 'quote');
          if (!result.ok) {
            setSubmitError(result.error);
            if (result.fieldErrors) {
              for (const [field, msgs] of Object.entries(result.fieldErrors)) {
                const first = msgs?.[0];
                if (first) {
                  methods.setError(field as keyof QuoteFormInput, {
                    type: 'server',
                    message: first,
                  });
                }
              }
            }
            revealErrorsRef.current = true;
            return;
          }
          clearDraft();
          // First name only — the confirmation page greets the lead by name.
          const firstName = data.contactName.trim().split(/\s+/)[0] ?? '';
          router.push(
            `/quote/thank-you?ref=${encodeURIComponent(result.reference)}&name=${encodeURIComponent(firstName)}`,
          );
        } catch {
          setSubmitError(
            'Something went wrong submitting your brief. Please try again, or email us at mecincja@gmail.com.',
          );
        }
      });
    },
    (errors) => {
      // Validation blocked submission. Find the earliest step that owns a
      // failing field and jump to it so the user actually sees the error.
      const bad = Object.keys(errors);
      const stepWithError = ([1, 2, 3, 4] as const).find((s) =>
        (STEP_FIELDS[s] as readonly string[]).some((f) => bad.includes(f)),
      );
      setSubmitError(errorSummary(bad));
      if (stepWithError && stepWithError !== step) goTo(stepWithError);
      else revealErrorsRef.current = true;
    },
  );

  return (
    <FormProvider {...methods}>
      <div ref={topRef} className="mx-auto max-w-3xl">
        <StepProgress current={step} onSelect={goBackTo} />
        {/* Screen-reader live announcement of the current step. */}
        <div className="sr-only" role="status" aria-live="polite">
          {STEP_TITLES[step]}
        </div>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          noValidate
          className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-line-ink)] bg-[var(--color-sand)] p-6 shadow-sm md:p-10"
        >
          <div ref={headingRef} tabIndex={-1} className="outline-none">
            {step === 1 && <Step1Service />}
            {step === 2 && <Step2Scale />}
            {step === 3 && <Step3Concept />}
            {step === 4 && <Step4Details onEdit={goBackTo} />}
          </div>

          {submitError && (
            <p
              className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-danger-line)] bg-[var(--color-danger-surface)] px-4 py-3 text-sm text-[var(--color-danger)]"
              role="alert"
            >
              {submitError}
            </p>
          )}

          <StepNav
            step={step}
            submitting={isPending}
            onBack={() => goBackTo(Math.max(1, step - 1) as Step)}
            onNext={handleNext}
          />
        </form>

        <p className="mt-6 text-center text-xs text-[var(--color-ink)]/70">
          Prefer to talk? Call{' '}
          <a href="tel:+18765658200" className="underline">
            +1 (876) 565-8200
          </a>{' '}
          or email{' '}
          <a href="mailto:mecincja@gmail.com" className="underline">
            mecincja@gmail.com
          </a>
          .
        </p>
      </div>
    </FormProvider>
  );
}
