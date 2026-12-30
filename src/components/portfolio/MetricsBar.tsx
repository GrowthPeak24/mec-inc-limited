import type { CaseStudyMetric } from '@/types/content';
import { clsx } from '@/lib/clsx';

export function MetricsBar({ metrics }: { metrics: readonly CaseStudyMetric[] }) {
  if (metrics.length === 0) return null;
  // Most entries describe the scope of the job rather than a measured result,
  // so they are titled as scope and sized as facts, not as headline numbers.
  return (
    <div>
      <h2 className="eyebrow text-[var(--color-sapphire)]">Project scope</h2>
      <dl
        className={clsx(
          'mt-5 grid grid-cols-1 divide-y divide-[var(--color-line-ink)] rounded-[var(--radius-xl)] border border-[var(--color-line-ink)] bg-[var(--color-paper)] md:divide-x md:divide-y-0',
          metrics.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3',
        )}
      >
        {metrics.map((m) => (
          <div key={m.label} className="p-6 md:p-8">
            <dt className="meta-label text-[var(--color-ink)]/70">
              {m.label}
            </dt>
            <dd className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-ink)] md:text-2xl">
              {m.value}
            </dd>
            {m.note && (
              <p className="mt-2 text-xs text-[var(--color-ink)]/70">{m.note}</p>
            )}
          </div>
        ))}
      </dl>
    </div>
  );
}
