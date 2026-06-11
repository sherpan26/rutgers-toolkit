import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="text-6xl" aria-hidden>
        🧭
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mt-2 text-slate-500">
        We couldn&apos;t find that resource. It may have been moved or never
        existed.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/browse"
          className="rounded-xl bg-scarlet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-scarlet-700"
        >
          Browse resources
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
