import Link from "next/link";

/** Sticky top navigation with the brand mark and primary links. */
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-scarlet-600 text-sm font-black text-white">
            RU
          </span>
          <span className="text-lg text-slate-900">
            Rutgers <span className="text-scarlet-600">Toolkit</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/browse"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            Browse
          </Link>
          <Link
            href="/submit"
            className="rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            Submit
          </Link>
        </div>
      </nav>
    </header>
  );
}
