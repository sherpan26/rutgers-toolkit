import Link from "next/link";

/** Footer with brand, links, and the unaffiliated disclaimer. */
export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-scarlet-600 to-scarlet-800 text-sm font-black text-white">
                R
              </span>
              <span className="text-[15px] font-bold tracking-tight text-slate-900">
                Rutgers Toolkit
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              A student-built directory of the apps, sites, and guides that make
              Rutgers easier — searchable, organized, and checked by hand.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Explore
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <FooterLink href="/">Home</FooterLink>
                </li>
                <li>
                  <FooterLink href="/browse">Browse</FooterLink>
                </li>
                <li>
                  <FooterLink href="/submit">Submit a resource</FooterLink>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Project
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  {/* TODO: point at the real repo once it's public */}
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-scarlet-600"
                  >
                    <GitHubMark className="h-4 w-4" />
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Rutgers Toolkit. Built by students, for
            students.
          </p>
          <p>
            Rutgers Toolkit is not officially affiliated with Rutgers University
            unless stated.
          </p>
        </div>
      </div>
    </footer>
  );
}

/** GitHub mark — lucide v1 dropped brand icons, so we inline the SVG. */
function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.06.78 2.14 0 1.54-.02 2.79-.02 3.17 0 .31.21.67.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-slate-600 transition-colors hover:text-scarlet-600"
    >
      {children}
    </Link>
  );
}
