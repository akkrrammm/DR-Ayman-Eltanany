"use client";

/** Any CMS screen that fails to load lands here instead of a blank page. */
export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="glass-panel mx-auto max-w-xl rounded-2xl p-6 text-center">
      <h1 className="text-lg font-bold text-brand-navy">This screen couldn&apos;t load</h1>
      <p className="mt-2 text-sm text-brand-muted">
        The CMS couldn&apos;t read from the database. Check your connection and try again. If it keeps happening, your
        session may have expired: sign out and in again.
      </p>
      <p className="mt-3 break-words text-xs text-danger">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="bg-brand-accent hover:bg-brand-accent-hover mt-5 rounded-full px-5 py-2 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
