import Link from "next/link";

/** Simple muted footer with a clear "unofficial project" disclaimer. */
export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold text-slate-900">
            Rutgers <span className="text-scarlet-600">Toolkit</span>
          </p>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            A student-built directory of the apps, sites, and guides that make
            Rutgers easier. Not affiliated with or endorsed by Rutgers University.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
          <Link href="/" className="hover:text-scarlet-600">
            Home
          </Link>
          <Link href="/browse" className="hover:text-scarlet-600">
            Browse
          </Link>
          <Link href="/submit" className="hover:text-scarlet-600">
            Submit a resource
          </Link>
        </nav>
      </div>
    </footer>
  );
}
