import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ExternalLink, Lightbulb, ShieldCheck } from "lucide-react";
import {
  CategoryBadge,
  SourceBadge,
  TypeBadge,
  VerifiedBadge,
} from "@/components/Badge";
import { ResourceCard } from "@/components/ResourceCard";
import { ReportBrokenLink } from "@/components/ReportBrokenLink";
import { getCategoryMeta, getTypeMeta } from "@/lib/categories";
import { cn, formatDate, getHostname } from "@/lib/utils";
import {
  getAllResources,
  getAlternativesFor,
  getResourceBySlug,
} from "@/data/resources";

/** Pre-render every resource page at build time. */
export function generateStaticParams() {
  return getAllResources().map((r) => ({ slug: r.slug }));
}

/** Per-resource <title>/description for SEO + nice link previews. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return { title: "Resource not found" };
  return {
    title: resource.name,
    description: resource.description,
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) notFound();

  const categoryMeta = getCategoryMeta(resource.category);
  const typeMeta = getTypeMeta(resource.type);
  const alternatives = getAlternativesFor(resource);
  const CategoryIcon = categoryMeta.icon;
  const TypeIcon = typeMeta.icon;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1 text-sm text-slate-500"
      >
        <Link href="/browse" className="transition-colors hover:text-scarlet-600">
          Browse
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden />
        <Link
          href={`/browse?category=${encodeURIComponent(resource.category)}`}
          className="transition-colors hover:text-scarlet-600"
        >
          {resource.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden />
        <span className="truncate font-medium text-slate-700">
          {resource.name}
        </span>
      </nav>

      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div
              className={cn(
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
                categoryMeta.tile
              )}
              aria-hidden
            >
              <CategoryIcon className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {resource.name}
              </h1>
              <p className="mt-2 max-w-xl leading-relaxed text-slate-600">
                {resource.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <CategoryBadge category={resource.category} />
                <TypeBadge type={resource.type} />
                <SourceBadge official={resource.official} />
                {resource.verified && <VerifiedBadge />}
              </div>
            </div>
          </div>

          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-scarlet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-scarlet-600/20 transition-colors hover:bg-scarlet-700"
          >
            Visit tool
            <ExternalLink className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>

      {/* Body: content + sidebar */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">About</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              {resource.longDescription ?? resource.description}
            </p>

            {resource.whyUseful && (
              <div className="mt-5 flex gap-3 rounded-xl border border-scarlet-100 bg-scarlet-50/70 p-4">
                <Lightbulb
                  className="h-5 w-5 shrink-0 text-scarlet-600"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <div>
                  <p className="text-sm font-semibold text-scarlet-700">
                    Why it&apos;s useful
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-scarlet-900/80">
                    {resource.whyUseful}
                  </p>
                </div>
              </div>
            )}

            {resource.tags.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Tags
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {resource.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/browse?q=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-scarlet-200 hover:bg-white hover:text-scarlet-700"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Details
            </h2>
            <dl className="mt-4 space-y-3.5 text-sm">
              <DetailRow label="Type">
                <span className="inline-flex items-center gap-1.5">
                  <TypeIcon className="h-3.5 w-3.5 text-slate-400" aria-hidden />
                  {typeMeta.label}
                </span>
              </DetailRow>
              <DetailRow label="Platforms">
                {resource.platforms.join(", ")}
              </DetailRow>
              <DetailRow label="Source">
                {resource.official ? "Official (Rutgers)" : "Community"}
              </DetailRow>
              <DetailRow label="Verified">
                {resource.verified ? "Yes" : "Not yet"}
              </DetailRow>
              {resource.creator && (
                <DetailRow label="Maintained by">{resource.creator}</DetailRow>
              )}
              <DetailRow label="Link">
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-scarlet-600 hover:underline"
                >
                  {getHostname(resource.url)}
                </a>
              </DetailRow>
              <DetailRow label="Last checked">
                {formatDate(resource.lastChecked)}
              </DetailRow>
            </dl>

            <div className="mt-5 space-y-4 border-t border-slate-100 pt-4">
              <ReportBrokenLink resourceName={resource.name} />
              <p className="flex gap-2 text-xs leading-relaxed text-slate-400">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden />
                Heading off-site? Only enter your NetID on official rutgers.edu
                pages.
              </p>
            </div>
          </section>
        </aside>
      </div>

      {/* Alternatives */}
      {alternatives.length > 0 && (
        <section className="mt-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-scarlet-600">
            Keep exploring
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900">
            Related &amp; alternatives
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            Other resources students pair with {resource.name}.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {alternatives.map((alt) => (
              <ResourceCard key={alt.id} resource={alt} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/** Label/value row used inside the sidebar details list. */
function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="shrink-0 text-slate-400">{label}</dt>
      <dd className="text-right font-medium text-slate-700">{children}</dd>
    </div>
  );
}
