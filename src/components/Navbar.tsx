"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Sticky top navigation. Client component so links can show an active state
 * via usePathname. Backdrop blur + hairline border keep it light but present.
 */
export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet-500"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-scarlet-600 to-scarlet-800 text-sm font-black text-white shadow-sm">
            R
          </span>
          <span className="text-[15px] font-bold tracking-tight text-slate-900">
            Rutgers Toolkit
          </span>
        </Link>

        <div className="flex items-center gap-1.5">
          <NavLink href="/browse" active={pathname.startsWith("/browse")}>
            Browse
          </NavLink>
          <Link
            href="/submit"
            className={cn(
              "ml-1 inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold shadow-sm transition-colors",
              pathname === "/submit"
                ? "bg-scarlet-700 text-white"
                : "bg-scarlet-600 text-white hover:bg-scarlet-700"
            )}
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden />
            Submit
          </Link>
        </div>
      </nav>
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-slate-100 text-slate-900"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
      )}
    >
      {children}
    </Link>
  );
}
