'use client';
import { useFormContext } from 'react-hook-form';
import type { QuoteInput } from '@/lib/schema/quote';
import { THEME_OPTIONS, CATERING_STYLE_OPTIONS } from '@/content/quote-options';
import { FieldError, inputCls, invalidProps } from '@/components/ui/Field';
import { SelectableCard } from './SelectableCard';
import { DesignUploadField } from './DesignUploadField';

export function Step3Concept() {
  const {
    register,
    watch,
    setValue,
    clearErrors,
    trigger,
    formState: { errors },
  } = useFormContext<QuoteInput>();

  const recheckCatering = () => {
    if (errors.cateringStyle) void trigger('cateringStyle');
  };

  // Catering lives in `services` and nowhere else, so this box, step 1, the
  // review and the notification email can never disagree about it.
  const services = watch('services') ?? [];
  const wantsCatering = services.includes('bespoke-catering');
  const cateringIsPrimary = watch('primaryService') === 'bespoke-catering';

  function toggleCatering(wanted: boolean) {
    const rest = services.filter((s) => s !== 'bespoke-catering');
    setValue('services', wanted ? [...rest, 'bespoke-catering'] : rest, { shouldDirty: true });
    if (!wanted) {
      setValue('cateringStyle', null);
      clearErrors('cateringStyle');
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow text-[var(--color-ink)]/70">
          Step 3 of 4
        </p>
        <h2 className="mt-2 font-[var(--font-display)] text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">
          Concept &amp; direction
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[var(--color-ink)]/70">
          Tell us how you&rsquo;re thinking about the look, feel, and outcomes.
        </p>
      </header>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-[var(--color-ink)]">
          Theme direction (optional)
        </legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {THEME_OPTIONS.map((opt) => (
            <SelectableCard
              key={opt.value}
              variant="radio"
              value={opt.value}
              label={opt.label}
              {...register('themePreference')}
            />
          ))}
        </div>
      </fieldset>

      <div className="space-y-4">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-[var(--color-line-ink)] text-[var(--color-ink)]"
            checked={wantsCatering}
            onChange={(e) => toggleCatering(e.target.checked)}
            disabled={wantsCatering && cateringIsPrimary}
          />
          <span>
            <span className="block text-sm font-medium text-[var(--color-ink)]">
              We need catering for this
            </span>
            {wantsCatering && cateringIsPrimary && (
              <span className="mt-0.5 block text-xs text-[var(--color-ink)]/70">
                This is your primary need. You can change it in step 1.
              </span>
            )}
          </span>
        </label>

        {wantsCatering && (
          <fieldset>
            <legend className="mb-3 text-sm font-medium text-[var(--color-ink)]">
              Catering style <span className="text-[var(--color-danger)]">*</span>
            </legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CATERING_STYLE_OPTIONS.map((opt) => (
                <SelectableCard
                  key={opt.value}
                  variant="radio"
                  value={opt.value}
                  label={opt.label}
                  {...register('cateringStyle', { onChange: recheckCatering })}
                  {...invalidProps('cateringStyle', errors.cateringStyle?.message)}
                />
              ))}
            </div>
            <FieldError name="cateringStyle">{errors.cateringStyle?.message}</FieldError>
          </fieldset>
        )}
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
          What does success look like? <span className="text-[var(--color-ink)]/70">(optional)</span>
        </span>
        <textarea
          rows={3}
          maxLength={600}
          placeholder="e.g. reposition brand for younger audience; 800 qualified attendees; press coverage in 3 outlets"
          className={inputCls}
          {...register('objectives')}
        />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]">
          Anything else we should know? <span className="text-[var(--color-ink)]/70">(optional)</span>
        </span>
        <textarea
          rows={4}
          maxLength={1200}
          placeholder="Constraints, VIP considerations, prior partners, references&hellip;"
          className={inputCls}
          {...register('notes')}
        />
      </label>

      <DesignUploadField />
    </div>
  );
}
