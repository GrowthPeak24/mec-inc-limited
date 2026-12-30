import type { ReactNode } from 'react';

/** Shared look for every text input, select and textarea on the form pages.
 *  16px on phones because iOS Safari zooms the page on focus below that. */
export const inputCls =
  'w-full rounded-[var(--radius-md)] border border-[var(--color-line-field)] bg-[var(--color-paper)] px-3.5 py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/65 focus:border-[var(--color-ink)] focus:outline-none aria-invalid:border-red-600 sm:text-sm';

const errorId = (name: string) => `${name}-error`;

/** Spread onto a control so assistive tech, the red border and
 *  `focusFirstInvalid` all agree on which field failed. */
export function invalidProps(name: string, message: string | undefined) {
  return message
    ? { 'aria-invalid': true as const, 'aria-describedby': errorId(name) }
    : {};
}

/** Render next to the <label>, not inside it, or the message becomes part of
 *  the field's accessible name. */
export function FieldError({ name, children }: { name: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <p id={errorId(name)} className="mt-1.5 text-sm text-red-700" role="alert">
      {children}
    </p>
  );
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Move focus to the first failing control, centred so the sticky header
 *  never covers it. Call after the errors have painted. */
export function focusFirstInvalid(root: ParentNode | null) {
  const first = root?.querySelector<HTMLElement>('[aria-invalid="true"]');
  if (!first) return;
  first.focus({ preventScroll: true });
  first.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'center',
  });
}
