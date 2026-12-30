import { z } from 'zod';
import {
  SERVICE_OPTIONS,
  EVENT_TYPE_OPTIONS,
  ATTENDEE_BAND_OPTIONS,
  BUDGET_BAND_OPTIONS,
  PRODUCTION_NEEDS_OPTIONS,
  THEME_OPTIONS,
  CATERING_STYLE_OPTIONS,
  HEAR_ABOUT_OPTIONS,
} from '@/content/quote-options';

/** Convert a readonly `{value,label}` list into a zod-compatible tuple
 *  of literal values. Zod's z.enum needs [string, ...string[]]. */
function values<T extends readonly { value: string }[]>(opts: T) {
  return opts.map((o) => o.value) as unknown as [T[number]['value'], ...T[number]['value'][]];
}

// Sub-schemas per wizard step -----------------------------------------------

export const step1Schema = z.object({
  services: z
    .array(z.enum(values(SERVICE_OPTIONS)))
    .min(1, 'Pick at least one service')
    .max(SERVICE_OPTIONS.length),
  primaryService: z.enum(values(SERVICE_OPTIONS), {
    message: 'Choose your primary need',
  }),
});

export const step2Schema = z.object({
  eventType: z.enum(values(EVENT_TYPE_OPTIONS)).optional(),
  attendeeCount: z.enum(values(ATTENDEE_BAND_OPTIONS)).optional(),
  eventDate: z
    .string()
    .refine((v) => v === '' || /^\d{4}-\d{2}-\d{2}$/.test(v), 'Use a valid date')
    .optional(),
  dateFlexible: z.boolean().default(false),
  location: z.string().max(120).optional(),
  budgetBand: z.enum(values(BUDGET_BAND_OPTIONS)).optional(),
  productionNeeds: z
    .array(z.enum(values(PRODUCTION_NEEDS_OPTIONS)))
    .max(PRODUCTION_NEEDS_OPTIONS.length)
    .default([]),
});

export const step3Schema = z.object({
  // NOTE: `.nullish()` not `.optional()`. These register onto radio GROUPS
  // (SelectableCard variant="radio"). React Hook Form yields `null` — not
  // `undefined` — for a radio group with nothing checked, and
  // `z.enum(...).optional()` rejects `null`, which silently blocks the
  // Step 3 → 4 advance and fails final submit. `.nullish()` accepts both.
  themePreference: z.enum(values(THEME_OPTIONS)).nullish(),
  cateringStyle: z.enum(values(CATERING_STYLE_OPTIONS)).nullish(),
  objectives: z.string().max(600).optional(),
  notes: z.string().max(1200).optional(),
  /** Public Supabase Storage URL for an uploaded design reference
   *  (PNG/JPEG/WEBP/PDF, ≤10MB). The upload happens client-side directly
   *  against the `design-uploads` bucket; only the resulting URL is
   *  submitted through the Server Action. The action re-validates that
   *  this URL sits on our project's storage domain and bucket path so a
   *  tampered payload can't inject an external link into the notification
   *  email. Max length matches the CHECK constraint on the column. */
  designUploadUrl: z
    .string()
    .url('Design upload URL is invalid')
    .max(2000)
    .optional(),
});

export const step4Schema = z.object({
  company: z.string().min(2, 'Company is required').max(120),
  contactName: z.string().min(2, 'Your name is required').max(120),
  role: z.string().max(120).optional(),
  email: z.string().email('Enter a valid work email'),
  phone: z.string().max(40).optional(),
  hearAbout: z.enum(values(HEAR_ABOUT_OPTIONS)).optional(),
  consent: z.literal(true, {
    message: 'Consent is required to submit',
  }),
  /** Anti-spam honeypot. Any non-empty value routes to the fake-success drop
   *  in the Server Action. Do NOT constrain with .max(0) — that would make
   *  the schema reject bots outright and reveal the trap. */
  website: z.string().optional(),
  /** Client-set epoch ms when the form mounted — must be ≥4s ago. */
  formStartedAt: z.number().int().nonnegative().optional(),
});

// Cross-field rules ----------------------------------------------------------
//
// Each rule sits on a small schema holding only the fields it reads. Zod skips a
// `superRefine` when its own object has any invalid field, so rules placed on the
// composed schema stayed silent until every step-4 field was valid: steps 2 and 3
// let incomplete answers through and the final submit rejected them.

const primaryRule = step1Schema.superRefine((data, ctx) => {
  if (!data.services.includes(data.primaryService)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['primaryService'],
      message: 'Primary service must be one of your selected services',
    });
  }
});

// Blank event date needs a "flexible" flag.
const dateRule = step2Schema
  .pick({ eventDate: true, dateFlexible: true })
  .superRefine((data, ctx) => {
    if (!data.eventDate && !data.dateFlexible) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['eventDate'],
        message: 'Pick a date, or tick \u201cDate is flexible\u201d',
      });
    }
  });

// Catering is wanted exactly when it is one of the services. There is no separate
// flag: a second one let a brief say "Bespoke Catering" and "not required" at once.
// Postgres enforces the style too (quote_requests_catering_style_when_required).
const cateringRule = z
  .object({
    services: step1Schema.shape.services,
    cateringStyle: step3Schema.shape.cateringStyle,
  })
  .superRefine((data, ctx) => {
    if (data.services.includes('bespoke-catering') && !data.cateringStyle) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['cateringStyle'],
        message: 'Pick a catering style so we can scope the menu',
      });
    }
  });

// Composed schema — shared by the wizard client-side and the Server Action.

export const quoteSchema = step1Schema
  .and(step2Schema)
  .and(step3Schema)
  .and(step4Schema)
  .and(primaryRule)
  .and(dateRule)
  .and(cateringRule);

export type QuoteInput = z.infer<typeof quoteSchema>;

/** Fields that each step is responsible for — used by RHF's `trigger()`
 *  to gate progression per step. */
export const STEP_FIELDS = {
  1: ['services', 'primaryService'] as const,
  2: [
    'eventType',
    'attendeeCount',
    'eventDate',
    'dateFlexible',
    'location',
    'budgetBand',
    'productionNeeds',
  ] as const,
  3: [
    'themePreference',
    'cateringStyle',
    'objectives',
    'notes',
    'designUploadUrl',
  ] as const,
  4: [
    'company',
    'contactName',
    'role',
    'email',
    'phone',
    'hearAbout',
    'consent',
  ] as const,
} as const;
