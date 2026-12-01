/** Shown while a CMS screen loads its data from Supabase. */
export function AdminLoading({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex flex-col gap-3" aria-busy="true" aria-live="polite">
      <div className="h-7 w-56 animate-pulse rounded-lg bg-white/70" />
      <div className="h-4 w-96 max-w-full animate-pulse rounded bg-white/60" />
      <div className="mt-4 flex flex-col gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="glass-panel h-14 animate-pulse rounded-xl" />
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
