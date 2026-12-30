'use client';
import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import type { QuoteInput } from '@/lib/schema/quote';
import { SERVICE_OPTIONS } from '@/content/quote-options';
import { FieldError, invalidProps } from '@/components/ui/Field';
import { SelectableCard } from './SelectableCard';

export function Step1Service() {
  const {
    register,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useFormContext<QuoteInput>();
  const selected = watch('services') ?? [];
  const primary = watch('primaryService');

  // Auto-set primary when exactly one service is picked, and clear it if
  // the currently-primary service is deselected.
  // Key on a stable string so the effect only runs when `services` changes.
  const selectedKey = selected.join('|');
  useEffect(() => {
    const list = selectedKey ? selectedKey.split('|') : [];
    if (list.length === 1 && primary !== list[0]) {
      setValue('primaryService', list[0] as QuoteInput['primaryService'], {
        shouldValidate: true,
        shouldDirty: true,
      });
    } else if (primary && !list.includes(primary)) {
      setValue('primaryService', '' as unknown as QuoteInput['primaryService'], {
        shouldValidate: false,
        shouldDirty: true,
      });
    }
  }, [selectedKey, primary, setValue]);

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow text-[var(--color-ink)]/70">
          Step 1 of 4
        </p>
        <h2 className="mt-2 font-[var(--font-display)] text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">
          Which services do you need?
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[var(--color-ink)]/70">
          Pick everything that applies. If you choose more than one, we&rsquo;ll ask which matters most.
        </p>
      </header>

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-[var(--color-ink)]">
          Services required
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {SERVICE_OPTIONS.map((opt) => (
            <SelectableCard
              key={opt.value}
              variant="checkbox"
              value={opt.value}
              label={opt.label}
              {...register('services', {
                onChange: () => {
                  if (errors.services) void trigger('services');
                },
              })}
              {...invalidProps('services', errors.services?.message)}
            />
          ))}
        </div>
        <FieldError name="services">{errors.services?.message}</FieldError>
      </fieldset>

      {/* One service is its own primary need, so the question only appears once
          there is a real choice, and lists only what was picked. */}
      {selected.length > 1 && (
        <fieldset>
          <legend className="mb-3 text-sm font-medium text-[var(--color-ink)]">
            Which is the primary need?
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {SERVICE_OPTIONS.filter((opt) => selected.includes(opt.value)).map((opt) => (
              <SelectableCard
                key={opt.value}
                variant="radio"
                value={opt.value}
                label={opt.label}
                {...register('primaryService')}
                {...invalidProps('primaryService', errors.primaryService?.message)}
              />
            ))}
          </div>
          <FieldError name="primaryService">{errors.primaryService?.message}</FieldError>
        </fieldset>
      )}
    </div>
  );
}
