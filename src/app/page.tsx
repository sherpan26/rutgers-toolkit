import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";
import { ResourceCard } from "@/components/ResourceCard";
import { CATEGORIES } from "@/lib/categories";
import {
  getAllResources,
  getCategoryCounts,
  getFeaturedResources,
  getRecentlyAdded,
} from "@/data/resources";

export default function HomePage() {
  const total = getAllResources().length;
  const featured = getFeaturedResources();
  const recent = getRecentlyAdded(6);
  const counts = getCategoryCounts();

  return (
    <div>
      {/* ───────────────────────────── Hero ───────────────────────────── */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="bg-dot-grid absolute inset-0 opacity-70" aria-hidden />
        <div className="absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-scarlet-100/50 blur-3xl" aria-hidden />

        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-scarlet-200 bg-scarlet-50 px-3 py-1 text-xs font-semibold text-scarlet-700">
            🪶 {total} resources · 10 categories · built by students
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Everything that makes{" "}
            <span className="text-scarlet-600">Rutgers</span> easier,
            <br className="hidden sm:block" /> in one place.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            Search, filter, and discover the best Rutgers apps, websites,
            guides, bots, and official links — vetted and organized for students.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-slate-500">
            <span>Popular:</span>
            {["bus", "canvas", "housing", "career fair"].map((term) => (
              <Link
                key={term}
                href={`/browse?q=${encodeURIComponent(term)}`}
                className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600 transition-colors hover:bg-slate-200"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── Categories ────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionHeading
          title="Browse by category"
          subtitle="Jump straight to what you need."
        />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/browse?category=${encodeURIComponent(cat.name)}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-scarlet-200 hover:shadow-md"
            >
              <span className="text-2xl" aria-hidden>
                {cat.icon}
              </span>
              <span className="mt-2 text-sm font-semibold text-slate-900 group-hover:text-scarlet-700">
                {cat.name}
              </span>
              <span className="mt-0.5 text-xs text-slate-400">
                {counts[cat.name] ?? 0} resources
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ──────────────────────────── Featured ─────────────────────────── */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <SectionHeading
            title="⭐ Featured resources"
            subtitle="The essentials every Rutgers student should bookmark."
            href="/browse"
            linkLabel="Browse all"
          />
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── Recently added ────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <SectionHeading
          title="🆕 Recently added"
          subtitle="Fresh resources from students and staff."
          href="/browse"
          linkLabel="View all"
        />
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>

      {/* ────────────────────────────── Submit CTA ─────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-center sm:px-12">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-scarlet-600/30 blur-3xl" aria-hidden />
          <h2 className="relative text-2xl font-bold text-white sm:text-3xl">
            Know a resource we&apos;re missing?
          </h2>
          <p className="relative mx-auto mt-2 max-w-lg text-slate-300">
            Help fellow Knights out. Submit an app, site, guide, or bot and we&apos;ll
            review it for the toolkit.
          </p>
          <Link
            href="/submit"
            className="relative mt-6 inline-flex items-center gap-2 rounded-xl bg-scarlet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-scarlet-700"
          >
            Submit a resource →
          </Link>
        </div>
      </section>
    </div>
  );
}

/** Small shared section header with an optional "see all" link. */
function SectionHeading({
  title,
  subtitle,
  href,
  linkLabel,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className="shrink-0 text-sm font-semibold text-scarlet-600 hover:text-scarlet-700"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
