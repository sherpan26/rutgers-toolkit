import Link from "next/link";

/**
 * Friendly empty state shown when filters match nothing. Optionally renders a
 * reset action (the Browse page passes one in to clear all filters).
 */
export function EmptyState({
  title = "No resources found",
  message = "Try a different search or clear your filters.",
  onReset,
  resetLabel = "Clear filters",
}: {
  title?: string;
  message?: string;
  onReset?: () => void;
  resetLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-16 text-center">
      <div
        className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-3xl"
        aria-hidden
      >
        🔍
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            {resetLabel}
          </button>
        )}
        <Link
          href="/submit"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Submit a resource
        </Link>
      </div>
    </div>
  );
}
