import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <Compass className="h-8 w-8" strokeWidth={1.5} aria-hidden />
      </div>
      <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="mt-2 leading-relaxed text-slate-500">
        We couldn&apos;t find that resource. It may have been moved or never
        existed.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/browse"
          className="rounded-xl bg-scarlet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-scarlet-700"
        >
          Browse resources
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
