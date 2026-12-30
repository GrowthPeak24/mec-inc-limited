export function FrostedBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="frost inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium tracking-wide text-white">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sapphire)]" aria-hidden />
      {children}
    </span>
  );
}
