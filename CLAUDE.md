# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **Marketing, Events and Catering (MEC) Inc. Limited** — a Jamaican B2B agency. Greenfield Next.js build replacing a 30MB PDF deck.

## Commands

```bash
npm run dev            # Turbopack dev server
npm run build          # Production build (uses Turbopack)
npm run typecheck      # tsc --noEmit — strict, noUncheckedIndexedAccess
npm run lint           # eslint . — flat config in eslint.config.mjs; errors fail, the QuoteBuilder watch() warning is known

# Media pipeline (Phase 0 — run only when the source PDF changes)
npm run media:extract  # extract embedded images → scripts/.raw/
npm run media:optimize # sharp → src/assets/media/**.avif + logos/**.png

# Replicate Real-ESRGAN upscales for low-res client photos (billable, needs REPLICATE_API_TOKEN;
# --use-system-ca for Avast). State in scripts/.upscale-state.json prevents duplicate charges.
node --use-system-ca scripts/upscale-replicate.mjs upscale|validate|encode [--from-source]
```

There is no test runner set up. Verify changes with `npm run typecheck && npm run build`, plus `npm run lint` for anything touching components. Manual QA passes: RLS smoke test, JS-disabled portfolio filtering, quote-form end-to-end, screen-reader pass.

**ESLint is hand-assembled, not `eslint-config-next`.** The project runs TypeScript 7 (native), which `typescript-eslint` cannot load yet, and `eslint-config-next`'s entry point requires it at import time and crashes. `eslint.config.mjs` therefore wires the same `@next/next`, `react`, `react-hooks` and `jsx-a11y` plugins by hand and parses TS with Next's Babel parser (`eslint-config-next/parser`); type errors stay with `tsc`. Do NOT alias `typescript` to the TS 6 compat package to make the packaged config work: `next build` needs the real `typescript` package with a `tsc` bin and fails at "Running TypeScript". `react-hooks/purity` is turned off for `ContactForm` and `FeedbackForm` only, because the dwell-time `useRef(Date.now())` is deliberate. When `typescript-eslint` supports TS 7.1+, switch back to spreading `eslint-config-next/core-web-vitals`.

## Architecture

### Locked constraints — do not breach without explicit approval

- **No Framer Motion / no UI kit / no icon library.** Motion is CSS-first (`@keyframes`, `IntersectionObserver` in `Reveal`, `prefers-reduced-motion` short-circuit). All icons are inline SVG. **Exception:** the logo `.marquee-track` is deliberately exempt from the reduced-motion short-circuit (product decision — horizontal decorative scroll, low vestibular risk, hover-pause is the accommodation). Do not re-add a `@media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; } }` block.
- **Only six client components ship sitewide:** `MobileNav`, `NavLinks`, `Reveal`, `QuoteBuilder` (+ its 4 steps), `ContactForm`, `FeedbackForm`. Everything else must remain a Server Component. Adding a 7th `'use client'` is a design decision, not a routine change. `NavLinks` (the desktop nav) exists only for `usePathname`, so the current page gets `aria-current` and an underline; the shared match rule is `isActiveHref` in `src/lib/nav.ts`, also used by `MobileNav`. It was the second deliberate breach, approved explicitly. `FeedbackForm` was the deliberate breach of the original 4-ceiling — the star-rating picker needs interactive hover/keyboard preview, and reusing the ContactForm progressive-enhancement pattern (native form + Server Action + honeypot + dwell) keeps every write-surface on the same mental model.
- **Motion values are tokens, not literals.** `globals.css` `@theme` holds `--ease-out-soft`, `--duration-control|nudge|card|image-zoom|reveal`, `--scale-image-zoom` and a derived `--stagger-step` (half the control duration); mirrored in `.impeccable/design.json`. Components use `duration-[var(--duration-card)] ease-out-soft`, never a raw `500ms` or `cubic-bezier`. Card grids stagger with `<Reveal stagger>` around a container marked `stagger`; that variant animates children with keyframes on `transform`, not a transition, because cards lift and zoom through Tailwind's separate `translate` and `scale` properties. Do not add a `transition` to `.stagger` children from CSS. The `confirm-*` animations on `/quote/thank-you` keep their own curves.
- **Hero (`HeroBento`) is never wrapped in `Reveal`** — it must paint before hydration for LCP.
- **No `tailwind.config.ts`.** Tailwind v4 config is `@theme { ... }` in `src/app/globals.css`. That file *is* the design system.
- **Brand accent tokens are `--color-sapphire` (#0F52BA) and `--color-signal-blue` (#0000FF).** They were renamed from the legacy `--color-gold` / `--color-gold-2` in Sept 2026 (the old names predated the rebrand); the old tokens no longer exist, so a branch cut before the rename must swap the names on rebase. Because sapphire is dark, any surface using either token as its background must pair it with `text-[var(--color-paper)]` (not `--color-ink`) for WCAG contrast. Do NOT write Tailwind-shaped placeholder class names built from a made-up token in this file — Tailwind v4 auto-scans markdown as source and will emit invalid CSS from them. **Never use `--color-signal-blue` (#0000FF) or `--color-sapphire` as TEXT on an ink surface**: they measure 2.2:1 and 2.7:1 against `--color-ink`. Use `--color-accent-on-dark` (#5B93FF, 6.5:1) for eyebrows, links and accent text on ink, and mark every dark surface `data-surface="ink"` (`Section tone="ink"` does it) so the focus ring switches to that tint. The base sapphire ring stays on light surfaces, including every form page.
- **`Button` `ghost`/`outline` inherit their colour — never hard-code one.** Both variants use `text-current` and a `border-current` ring so they take their colour from the `Section` tone wrapper (paper on `ink`, ink on `sand`/`paper`). They were previously pinned to the paper token, which rendered white-on-white inside a `tone="paper"` section and white-on-sand inside `tone="sand"` — invisible CTAs on the home page. Only `primary` carries fixed colours. If you re-pin `ghost`/`outline` to a literal token, you reintroduce that bug on every light surface.
- **Two small-caps roles, defined once in `globals.css`:** the `eyebrow` utility is the kicker above a heading (12px, 0.18em) and `meta-label` is the quieter label on stats, captions and data (12px, 0.14em). Set the colour at the call site (sapphire on light, `--color-accent-on-dark` on ink). Do not hand-roll 11px or 0.2em variants again. Labels sit at ≥6.3:1; do not drop them below `ink/70` on light or `paper/65` on ink.
- **Text over a photograph uses paper, not the accent, and needs its contrast measured in pixels.** axe cannot score text on images, so it reports nothing. On `/services/[category]` the kicker sits above the solid part of the scrim, where `--color-accent-on-dark` fell to 2.3:1; it is `--color-paper`, and the scrim climbs higher below `md` because the copy fills nearly the whole hero on phones. Both halves are needed: white alone measured 2.85:1 at 320px.
- **A scrim belongs to the text it protects.** `BentoTile` puts the gradient on the caption block, so it always starts above the first line. `NextCaseStudy` keeps the darker scrim until `lg`.
- **Overlay cards size from their text.** Put the copy in flow and the photo in an `absolute inset-0` layer (`NextCaseStudy`); absolute copy over an `aspect-*` box clips on phones. `whitespace-nowrap` badges and `meta-label` text also overflow narrow columns, so `HeroBento`'s small tiles and `TrustStats` stay stacked below 480px, and the `/about` facts below `sm`.
- **`sizes` must describe the drawn image, not the slot, when `object-cover` crops.** The lead `HeroBento` tile is about 270px wide at desktop but 560px tall with a 3:4 photo, so the image is drawn 420px wide.
- **Client logos keep their brand colours.** NCB and Scotiabank guidelines forbid recolouring, so `ClientMarquee` evens out visual weight by sizing each logo to a similar painted area (from its intrinsic aspect ratio), never with a grayscale or opacity filter. The old per-logo `width` field is gone. The deck splits Kingston Freeport across two images and Phase 0 shifted every filename after it by one, so logos and alt text were wrong until Dec 2026. Check a logo by eye, never by filename. `TRUST_STATS` says "20+" because the strip holds 23 organisations.
- Photography is imported as `StaticImageData` (never string paths) so `next/image` gets intrinsic dimensions and auto-`blurDataURL`. Turbopack prints "AVIF image not supported" warnings on these imports — expected, files are pre-optimized by the sharp pipeline.
- **AVIF imports carry a fake `width: 100, height: 100`.** Because Turbopack can't decode AVIF, every `.avif` static import gets placeholder dimensions. That is harmless only because every AVIF slot renders with `fill` + an `aspect-*` wrapper. Any image whose intrinsic size is used (no `fill`, or a component that reads `src.width`/`src.height`, e.g. `SetupGallery` on `/services/[category]`, which classifies each photo as landscape or portrait and packs a flush-bottomed mosaic) must be imported as **WebP** (or PNG/JPEG) or it is treated as a square. The `next/image` optimizer still serves AVIF to browsers via `images.formats`, so WebP sources cost nothing on the wire.
- **Case-study media was visually re-mapped (Sept 2026); still verify by eye before reassigning.** Phase 0 assigned deck extracts to the wrong studies (Bigga showed NCB Capital Markets photos, Wisynco showed GRL ads, etc.). Every file under `src/assets/media/{case-studies,themes}/**` was decoded and checked against its study, and `scripts/media-manifest.json` now records the true `raw` source. Deck page map: p10 Wisynco, p11 Bigga, p12/p19 GRL-Geddes ads, p13 McIntosh/Hampden/Caribbean Airlines booths, p14 NCB Capital Markets, p15 NCB Pinnacle + NCB Champions, p16–17 misc/NCB CM, p19-i06 "Breakfast at the Pavilion" flyer. The Jan 2024 garden photos (swing arch, paper-fan lounges, tropical bar) are **NCB Capital Markets' "Breakfast at the Pavilion" at Hope Gardens, not Hampden** — the bar shows an NCB CM logo. They ship unattributed in the Event Production gallery. Re-encode only what changed with `node scripts/optimize-media.mjs --only=<dest-prefix,...>`; a bare run rewrites every asset.
- **Never ship an AI upscale that alters faces or lettering.** Real-ESRGAN 4x on ~10–25px faces invents new features (several subjects are school students), and small signage text gets rewritten ("INSERT" became "DISCUT"). Those items are in `REJECTED` in `scripts/upscale-replicate.mjs`; review every upscale at 1:1 before encoding. A retry at x2 failed the same way, so rejected images are **dropped** (Wisynco and Bigga galleries are empty), not shipped as low-res originals. Bigga's only hero is 896px wide, so `heroIsSmall` caps it at 900px on desktop; remove the flag when the client supplies a larger original.
- **Case-study copy may only say what the photos or the client support.** GRL and Geddes Refrigeration are one client and one study (`grl-cool-fi-di-summer`). McIntosh and Hampden are written as booth builds because that is all the photos show.
- **Encode width, not source width, is what makes full-bleed images look soft.** `/portfolio/[slug]` and `/services/[category]` heroes render at `sizes="100vw"`, and next/image never requests more than the largest `deviceSizes` entry (1920). The `hero` and `bento` roles in `scripts/optimize-media.mjs` therefore encode at 1920. An upscale squeezed into a 1400px `card` encode is stretched by the browser and reads as "low-res" even though the source is fine. When a model rewrites tiny lettering it can't be trusted on (e.g. Geddes' footer "REFRIGERATION LTD."), give the item a `restore` box in `scripts/upscale-replicate.mjs`: that region is redrawn from a Lanczos resize of the original.
- **Non-case-study photography comes from the client's own folders, not the deck.** Hero bento, pillars (`manifest.pillars` → `src/assets/media/pillars/`), decor themes and `/about` point at `src/assets/images/**` via `../../src/assets/images/...` raw paths in `scripts/media-manifest.json`. WhatsApp-size sources (≤1600px) run through Real-ESRGAN x2 first; 12 MP camera originals are encoded directly, because upscaling them only adds cost before sharp downsizes to the 1200–1600px slot. `src/assets/images/` is gitignored, so these re-encodes only work on the machine that holds the originals.

### Data flow

Content is hardcoded, strongly-typed TS in `src/content/*.ts` using `as const satisfies readonly T[]`. This makes tags, slugs, and enums compile-time-checked across the app. The contract lives in `src/types/content.ts` — change types there, not in the content files.

Routes:
- `src/app/not-found.tsx` is the 404 for every unmatched URL and for `dynamicParams=false` misses.
- Static (`○`): `/`, `/about`, `/services`, `/contact`, `/privacy`, `/quote`, `/feedback`
- SSG with `generateStaticParams` + `dynamicParams=false` (`●`): `/services/[category]` (3 categories), `/portfolio/[slug]` (9 case studies). Renaming or removing a slug needs a permanent redirect in `next.config.ts`
- Dynamic (`ƒ`): `/portfolio` (reads `?tag=`), `/quote/thank-you` (reads `?ref=`), `/feedback/thank-you` (reads `?ref=`)

`CaseStudy.metrics` renders under the heading "Project scope" because most entries describe the job, not a measured result. Do not restyle them as headline numbers unless the client supplies real figures.

Portfolio filtering is **URL-driven `<Link href="?tag=...">`**, not click handlers — so filters work with JS disabled, are shareable, and the filter component ships zero client JS. Canonical is always `/portfolio`; filtered variants set `robots.index=false`.

Both card grids that use `CaseStudyCard` are deliberately **uniform — no `feature`/`col-span` rhythm** (product decision). `FeaturedCaseStudies` (home) is a 2×2; `PortfolioGrid` (`/portfolio`) is a 3-col (`sm:grid-cols-2 lg:grid-cols-3`). Reason: mixing a tall feature card (aspect 16/10 + bigger heading) with short `col-span-2` neighbours in one grid row made `items-stretch` inflate the short cards, leaving ragged whitespace. `items-stretch` on a uniform grid instead equalises height per row and keeps every card aligned at any (filtered) result count. Do NOT reintroduce a `feature` hero card in either grid. (`CaseStudyCard` still accepts a `feature` prop but no caller passes it.)

### Quote Builder — the critical path

One zod schema (`src/lib/schema/quote.ts`) is shared by the wizard and the Server Action (`src/actions/quote.ts`). Per-step gating uses `trigger(STEP_FIELDS[n])` — the `STEP_FIELDS` map is part of the schema module.

`QuoteBuilder.tsx` uses split RHF generics: `useForm<QuoteFormInput, unknown, QuoteInput>` where `QuoteFormInput = z.input<typeof quoteSchema>`. This is required because zod `.default()` produces different input vs output types — collapsing them back to a single generic breaks `defaultValues` typing.

Server Action pipeline: zod parse → honeypot (`website` field non-empty → fake success, no insert) → dwell-time check (<4s → fake success) → salted IP hash → rate-limit RPC (fail-open) → Supabase insert → best-effort Resend email (`reply_to` set to lead's email). Reference format: `MEC-YYYY-XXXXXXXX` (8 base32 chars, no `0/O/1/I/L`).

**Honeypot schema gotcha:** the `website` field must stay `z.string().optional()` — NEVER add `.max(0)`. A `.max(0)` rule makes zod reject bot submissions outright and returns a `fieldErrors.website` message, revealing the trap. The security guarantee comes from the Server Action's silent-drop branch, not from schema rejection.

**Empty-string enum gotcha (two-layer trap):** `<select><option value="">Select…</option></select>` emits `""` on default, but `z.enum(...).optional()` accepts `undefined` only — `""` fails validation. AND Postgres CHECK constraints reject `""` even after zod. Both layers must coerce:
- Client: register with `setValueAs: (v) => (v === '' ? undefined : v)` — see the `emptyToUndef` helper in `Step2Scale.tsx` / `Step4Details.tsx`.
- Server Action: use `data.field || null` (NOT `?? null`) for every enum-backed column when writing to Supabase. `??` passes `""` through and Postgres rejects the insert with a generic "Something went wrong saving your brief" toast.
**Radio-group enum gotcha (`.nullish()` not `.optional()`):** `SelectableCard variant="radio"` fields (`themePreference`, `cateringStyle`) register onto a radio GROUP. React Hook Form yields `null` — NOT `undefined` — for a group with nothing checked, and `z.enum(...).optional()` rejects `null`. This silently fails `trigger()` (blocking the Step 3→4 advance with no visible error) and fails final submit. These fields MUST be `z.enum(...).nullish()`. Consumers of the value (e.g. `ReviewSummary`) then need `?? undefined` before passing to `string | undefined` helpers. Do NOT "simplify" these back to `.optional()`.

**Sticky error-banner gotcha:** `QuoteBuilder.tsx` keeps an aggregated `submitError` banner ("Please fix: …") set by a failed `handleNext`/submit. It is separate from RHF's per-field errors (which self-clear on blur), so it MUST be cleared on any edit via a `methods.watch(() => setSubmitError(null))` subscription. Without it the banner lingers after the user has already corrected the fields, reading as a false "still broken". Do NOT remove that watch effect.

**Cross-field rules live on small schemas, not on the composed one.** Zod skips a `superRefine` when its own object has any invalid field, so rules on the whole `quoteSchema` stayed silent until every step-4 field was valid, and steps 2 and 3 let incomplete answers through. Each rule (`primaryRule`, `dateRule`, `cateringRule`) sits on a schema holding only the fields it reads and is joined with `.and()`. Do not merge them back. Catering is wanted exactly when `services` includes `bespoke-catering`: there is no separate form flag, the step 3 checkbox edits `services`, and the action derives the `catering_required` column. When a rule spans two inputs, the other input's `onChange` must re-`trigger` the errored field (see `recheckDate`, `recheckCatering`).

**Quote draft keeps its original `formStartedAt`.** `QuoteBuilder` saves step and values to `sessionStorage` (`mec-quote-draft`), minus consent and the honeypot, and clears it on success. Restoring must not reset `formStartedAt`: a fresh value makes a quick submit after a reload fail the 4s dwell check, which drops the lead while reporting success.

**Focus on the first error runs in an effect, not in the submit handler.** `QuoteBuilder` sets `revealErrorsRef` and an effect on `[errors, submitError]` calls `focusFirstInvalid`. React Hook Form publishes errors after the handler returns, so `requestAnimationFrame` left focus on Submit the first time.

**Form fields share `src/components/ui/Field.tsx`** (`inputCls`, `invalidProps`, `FieldError`, `focusFirstInvalid`). A new field needs both `invalidProps` and `FieldError`, or it gets no red border and focus skips it. Error colours are the `--color-danger*` tokens. Control outlines use `--color-line-field` (3:1), not the `--color-line-ink` hairline. `DesignUploadField` imports the Supabase client dynamically to keep supabase-js out of the initial `/quote` bundle; do not make it static.

`ContactForm` posts through the **same** Server Action with `source='contact'` — the schema tolerates the reduced contact-form payload by defaulting `services=['strategic-marketing']` and `dateFlexible=true`.

### Feedback capture (`/feedback`)

Separate write-surface, mirrors the quote pipeline but with its own table, schema, and action:
- Schema: `src/lib/schema/feedback.ts` (`feedbackSchema`, `FEEDBACK_SERVICE_AREA_OPTIONS`).
- Server Action: `src/actions/feedback.ts` (`submitFeedback`) — zod parse → honeypot → dwell → salted IP hash → `feedback_rate_limit_ok` RPC (fail-open) → insert → best-effort Resend notification via `sendFeedbackNotification` in `src/lib/email.ts` (only sets `reply_to` when the customer left an email — Resend rejects an empty string).
- Table: `public.feedback_submissions` in `supabase/migrations/20260809120000_feedback_submissions.sql`. Same anon-INSERT-only-with-consent RLS. `allow_public` (independent of `consent`) is the one flag that gates whether feedback can be surfaced on marketing pages; anything with `allow_public=false` is internal-only. `rating` is a `smallint CHECK (rating between 1 and 5)` — the client `<input type="radio">` group posts a string and the schema uses `z.coerce.number()`.
- The star picker is a real radio group (submittable with JS off). If the site ever needs a 0-JS `/feedback` path, replace `FeedbackForm`'s `useTransition` wrapper with a native `<form action={submitFeedback}>` and drop the honeypot's dwell guard — the current progressive-enhancement wrapper is the one deliberate breach of the historical 4-client-component ceiling.

### Supabase

Project: `mec-inc-website` (us-east-1, region chosen for Caribbean latency). Tables + policies:
- `public.quote_requests` — `supabase/migrations/20260807120000_quote_requests.sql`
- `public.feedback_submissions` — `supabase/migrations/20260809120000_feedback_submissions.sql`
- Storage bucket `design-uploads` — `supabase/migrations/20260810120000_design_uploads_storage.sql`. Public-READ (so the notification email link opens without a Supabase session), anon-INSERT scoped to this bucket only, no update/delete. Bucket-level `file_size_limit=10MB` and `allowed_mime_types` (png/jpeg/webp/pdf) enforce the client's constraints server-side. `quote_requests.design_upload_url` persists the public URL. **Server Action re-validates the URL** (`sanitiseDesignUploadUrl` in `src/actions/quote.ts`) against `NEXT_PUBLIC_SUPABASE_URL` origin + `/storage/v1/object/public/design-uploads/` path prefix so a tampered payload can't inject an external link into the notification email. Upload happens client-side (`DesignUploadField` in `src/components/quote/DesignUploadField.tsx`) using the publishable anon key; only the resulting URL rides through the RHF payload.

Security model:
- **`anon` role has INSERT only**, and only when `consent = true` — no select/update/delete policy exists.
- **Postgres `CHECK` constraints mirror every zod enum.** When adding/renaming an option in `src/content/quote-options.ts`, you MUST also update the matching CHECK in the migration. A tampered payload should fail twice (zod, then Postgres). Array columns (`services`, `production_needs`) use an element-allowlist CHECK via `<@ array[...]::text[]` — keep that in sync when the enum changes, not just the scalar CHECKs.
- Rate-limiting is a `SECURITY DEFINER` function per table — `quote_rate_limit_ok(ip_hash)` and `feedback_rate_limit_ok(ip_hash)` — granted only to `service_role` (revoked from `anon`/`authenticated`). Both are 5/hour.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only, never `NEXT_PUBLIC_*`. It must be pasted manually from the Supabase dashboard — the MCP does not return it.

Two lazy singleton clients:
- `src/lib/supabase/admin.ts` — `supabaseAdmin()`, service-role, Server Actions only.
- `src/lib/supabase/anon.ts` — `supabaseAnon()`, publishable key.

Any lib file that reads a server-only env (`SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `IP_HASH_SALT`) starts with `import 'server-only';` — currently `src/lib/supabase/admin.ts`, `src/lib/email.ts`, `src/lib/reference.ts`. This turns an accidental client import into a build error.

Security headers (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) are set in `next.config.ts` via an `async headers()` block, not middleware. CSP includes `'unsafe-inline'` on `script-src` and `style-src` — required for Next.js hydration inline scripts and Tailwind runtime styles. Removing `'unsafe-inline'` breaks hydration; nonce-based CSP would require middleware and adds request-time cost.

### SEO

`src/lib/seo/` holds JSON-LD builders. Organization + LocalBusiness live in the root layout (`src/app/layout.tsx`). `FAQPage` is generated from the **same** `faqs` array that renders the `<details>` UI — one source, no drift. Case studies emit `CreativeWork` + `BreadcrumbList`; category pages emit `Service` + `OfferCatalog`.

### Path alias

`@/*` → `./src/*` (no `baseUrl` in `tsconfig.json` — modern TS 5+ style).

## CSP: `'unsafe-eval'` is a deliberate dev/prod split

`next.config.ts` builds one CSP for every route with a single environment-gated token: `script-src` gains `'unsafe-eval'` when `NODE_ENV !== 'production'`, and never otherwise. React's *development* build needs `eval()` for debugging features; without it the dev server serves HTML that never hydrates, and the only signal is a console error beginning "eval() is not supported in this environment".

Symptom if that dev branch is ever removed: every `Reveal`-wrapped section sits at opacity 0 (its `IntersectionObserver` never runs), so the page reads as blank bands below the hero — and `MobileNav`, `ContactForm`, `FeedbackForm`, `DesignUploadField` and the whole `QuoteBuilder` wizard are inert, which makes the quote-form and screen-reader QA passes impossible to run locally. Do NOT diagnose that as a broken `Reveal` or delete its opacity rule.

The shipped header is unchanged by the split: production and Vercel preview builds both run with `NODE_ENV=production` and emit exactly `script-src 'self' 'unsafe-inline'`. Never add `'unsafe-eval'` unconditionally.

### `frame-src` and the only third-party origin

`/contact` embeds an OpenStreetMap iframe — the site's **one** third-party runtime origin. It is keyless on purpose (no Google/Mapbox account, key or billing), and its bbox is derived from `SITE.geo` rather than hardcoded. Swapping it for a Google or Mapbox map is not a drop-in: that needs an API key *and* a new `img-src`/`frame-src` host, so it stops being a pure front-end change.

The trap: the CSP had **no `frame-src`**, and a missing `frame-src` silently falls back to `default-src 'self'`. A cross-origin iframe then renders as a blank box with **no console error and no network request** — which is exactly how the map read before this was added. Any future embed (video, calendar, booking widget) needs its host added to `frame-src` or it will fail the same silent way. `frame-ancestors 'none'` is unrelated and governs who may frame *us*.

## Local dev TLS (Windows / Avast)

`npm run dev` and `npm run start` launch Next via `node --use-system-ca ./node_modules/next/dist/bin/next ...` (not the bare `next` bin). Reason: this dev machine runs **Avast**, which MITM-intercepts HTTPS and presents its own root CA. Node's bundled CA store doesn't trust it, so Server Action `fetch` calls to Supabase fail with `UNABLE_TO_VERIFY_LEAF_SIGNATURE` → the user sees "Something went wrong saving your brief" even though the schema/insert are correct. `--use-system-ca` makes Node trust the Windows cert store (which holds Avast's root), fixing it independent of whether the launching shell inherited `NODE_EXTRA_CA_CERTS`. This is **dev-only** — Vercel prod has no MITM proxy. If you see `fetch failed` from a Server Action locally, this is the cause; do NOT disable TLS verification (`NODE_TLS_REJECT_UNAUTHORIZED=0`).

Avast also quarantines TypeScript 7's native compiler. When `npm run typecheck` or the "Running TypeScript" step of `npm run build` fails with `Executable not found: ...\@typescript\typescript-win32-x64\lib\tsc.exe`, the file was deleted from `node_modules`, not broken by code. Restore it with `rm -rf node_modules/@typescript/typescript-win32-x64 && npm install --no-save @typescript/typescript-win32-x64@<locked version>` (a plain `npm install` reports "up to date" and restores nothing). Always check the exit code: piping build output through `tail` hides this failure.

Vercel **Production deploys only from `main`**; branch pushes produce SSO-protected preview URLs that `curl` or `fetch` cannot read (302 to `vercel.com/sso-api`). If the live site still shows old content after a push, check which commit the latest Production deployment was built from (`gh api repos/GrowthPeak24/mec-inc-limited/deployments?environment=Production`) before debugging code.

## Environment variables

See `.env.example`. `NEXT_PUBLIC_SITE_URL` drives `metadataBase`, canonicals, sitemap, and OG — set it before Phase 8 or all of it regenerates. `IP_HASH_SALT` must be ≥32 chars and stable across deploys, or historical rate-limit hashes become useless.

## Known risks

1. Client photography quality (Phase 0 gate) — do not ship on ≤900px upscales.
2. Domain not yet decided.
3. Kingston 6 geo coordinates and "2014" founding date (`SITE.founded`, but also written into the `/about` timeline and its "since 2014" heading, with "more than a decade" copy on `/` and `/about` depending on it; never write a fixed count such as "ten years") are approximations pending client confirmation — wrong geo hurts local pack ranking, and `SITE.geo` now also positions the public map marker on `/contact`.
4. Client logo rights (NCB, Scotiabank strict guidelines).
5. JMD budget bands in `src/content/quote-options.ts` are guesses — validate before launch.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
