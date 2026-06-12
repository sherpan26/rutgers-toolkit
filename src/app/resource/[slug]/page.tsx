import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  BadgePercent,
  CalendarClock,
  ChevronRight,
  ExternalLink,
  Lightbulb,
  ShieldCheck,
  Ticket,
  UserCheck,
} from "lucide-react";
import { CategoryBadge, SourceTrustBadge, TypeBadge } from "@/components/Badge";
import { ResourceCard } from "@/components/ResourceCard";
import { ReportBrokenLink } from "@/components/ReportBrokenLink";
import {
  getCategoryMeta,
  getSourceMeta,
  getTypeMeta,
  getVerificationMeta,
} from "@/lib/categories";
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
  const typeMeta = getTypeMeta(resource.resourceType);
  const sourceMeta = getSourceMeta(resource.sourceType);
  const verificationMeta = getVerificationMeta(resource.verificationStatus);
  const alternatives = getAlternativesFor(resource);
  const CategoryIcon = categoryMeta.icon;
  const SourceIcon = sourceMeta.icon;
  const VerificationIcon = verificationMeta.icon;

  const isDeprecated = resource.verificationStatus === "deprecated";
  const isNonRutgers =
    resource.sourceType === "Community-made" ||
    resource.sourceType === "Third-party";
  const isPerk = Boolean(resource.perkType);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex items-center gap-1 text-sm text-slate-500"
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

      {/* Hero card: identity + CTA + quick facts */}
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
              <p className="mt-0.5 text-sm text-slate-400">
                {getHostname(resource.url)}
              </p>
              <p className="mt-2.5 max-w-xl leading-relaxed text-slate-600">
                {resource.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <CategoryBadge category={resource.category} />
                <TypeBadge type={resource.resourceType} />
                <SourceTrustBadge
                  sourceType={resource.sourceType}
                  verificationStatus={resource.verificationStatus}
                />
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

        {/* Quick facts bar */}
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-4">
          <QuickFact label="Type" value={typeMeta.label} />
          <QuickFact
            label="Source"
            value={resource.sourceType}
            sub={verificationMeta.label}
            subClass={
              resource.verificationStatus === "verified"
                ? "text-emerald-600"
                : resource.verificationStatus === "deprecated"
                  ? "text-amber-600"
                  : "text-slate-400"
            }
          />
          <QuickFact label="Campus" value={resource.campus} />
          <QuickFact
            label="Last checked"
            value={
              resource.lastVerifiedAt
                ? formatDate(resource.lastVerifiedAt)
                : "Not yet"
            }
          />
        </div>
      </div>

      {/* Deprecated banner */}
      {isDeprecated && (
        <div className="mt-4 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle
            className="h-5 w-5 shrink-0 text-amber-600"
            aria-hidden
          />
          <p className="text-sm leading-relaxed text-amber-800">
            <span className="font-semibold">This resource has been retired.</span>{" "}
            {resource.trustNote ??
              "It's kept here for reference only — check the alternatives below for the current replacement."}
          </p>
        </div>
      )}

      {/* Body: main column + combined sidebar */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-5 lg:col-span-2">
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

          {/* Perk details — only for benefit resources */}
          {isPerk && (
            <section className="rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <BadgePercent
                  className="h-5 w-5 text-cyan-600"
                  strokeWidth={1.75}
                  aria-hidden
                />
                Perk details
              </h2>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <PerkFact
                  icon={BadgePercent}
                  label="Perk type"
                  value={resource.perkType!}
                />
                {resource.eligibility && (
                  <PerkFact
                    icon={UserCheck}
                    label="Who's eligible"
                    value={resource.eligibility}
                  />
                )}
                {resource.redemptionMethod && (
                  <PerkFact
                    icon={Ticket}
                    label="How to claim"
                    value={resource.redemptionMethod}
                  />
                )}
                {resource.expiresAt && (
                  <PerkFact
                    icon={CalendarClock}
                    label="Expires"
                    value={formatDate(resource.expiresAt)}
                  />
                )}
              </dl>
            </section>
          )}
        </div>

        {/* Sidebar: one combined trust + details card (no stacked gaps) */}
        <aside>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Trust &amp; ownership
            </h2>

            <div className="mt-4 flex items-start gap-3">
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  sourceMeta.tile
                )}
                aria-hidden
              >
                <SourceIcon className="h-4.5 w-4.5" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {resource.sourceType}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                  {sourceMeta.description}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-2.5">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700">
                <VerificationIcon
                  className={cn(
                    "h-4 w-4",
                    resource.verificationStatus === "verified" &&
                      "text-emerald-500",
                    resource.verificationStatus === "unverified" &&
                      "text-slate-400",
                    resource.verificationStatus === "deprecated" &&
                      "text-amber-500"
                  )}
                  aria-hidden
                />
                {verificationMeta.label}
              </span>
              <span className="text-xs text-slate-400">
                {resource.lastVerifiedAt
                  ? `Checked ${formatDate(resource.lastVerifiedAt)}`
                  : "Not yet checked"}
              </span>
            </div>

            {resource.trustNote && !isDeprecated && (
              <p className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-600">
                {resource.trustNote}
              </p>
            )}

            {isNonRutgers && (
              <div className="mt-4 flex gap-2.5 rounded-xl border border-amber-100 bg-amber-50/70 p-3.5">
                <AlertTriangle
                  className="h-4 w-4 shrink-0 text-amber-500"
                  aria-hidden
                />
                <p className="text-xs leading-relaxed text-amber-800">
                  This resource is not maintained by Rutgers. Review permissions
                  before logging in or installing anything.
                </p>
              </div>
            )}

            <p className="mt-4 flex gap-2 text-xs leading-relaxed text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden />
              Only enter your NetID on rutgers.edu or officially linked Rutgers
              services.
            </p>

            {/* Compact details — merged here so the sidebar is one block */}
            <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
              <DetailRow label="Platforms">
                {resource.platforms.join(", ")}
              </DetailRow>
              {resource.creatorName && (
                <DetailRow label="Maintained by">
                  {resource.creatorName}
                </DetailRow>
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
            </dl>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <ReportBrokenLink resourceName={resource.name} />
            </div>
          </section>
        </aside>
      </div>

      {/* Alternatives */}
      {alternatives.length > 0 && (
        <section className="mt-10">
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

/** One cell of the hero quick-facts bar. */
function QuickFact({
  label,
  value,
  sub,
  subClass,
}: {
  label: string;
  value: string;
  sub?: string;
  subClass?: string;
}) {
  return (
    <div className="bg-slate-50/80 px-4 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </p>
      <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
        {value}
        {sub && (
          <span className={cn("ml-1.5 text-xs font-medium", subClass)}>
            · {sub}
          </span>
        )}
      </p>
    </div>
  );
}

/** One fact inside the Perk details panel. */
function PerkFact({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{
    className?: string;
    strokeWidth?: number;
    "aria-hidden"?: boolean;
  }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
      <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold text-slate-800">{value}</dd>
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
