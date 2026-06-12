import Link from "next/link";
import { AlertTriangle, ArrowUpRight, BadgeCheck } from "lucide-react";
import { getCategoryMeta } from "@/lib/categories";
import type { Resource } from "@/lib/types";
import { cn, getHostname } from "@/lib/utils";
import { CategoryBadge, SourceTrustBadge, TypeBadge } from "./Badge";

/**
 * The primary unit of the UI — a fully clickable card linking to the
 * resource's detail page.
 *
 * Layout contract: identity + trust on top (icon tile, name, verification
 * glyph, hostname), description in the middle, then one calm metadata row
 * pinned to the bottom: category chip, type chip, and a single combined
 * source/trust chip ("Official Rutgers · Verified") instead of badge soup.
 */
export function ResourceCard({ resource }: { resource: Resource }) {
  const meta = getCategoryMeta(resource.category);
  const Icon = meta.icon;

  return (
    <Link
      href={`/resource/${resource.slug}`}
      className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-scarlet-500 focus-visible:ring-offset-2"
    >
      <div className="flex items-start gap-3.5">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            meta.tile
          )}
          aria-hidden
        >
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-1.5 text-[15px] font-semibold text-slate-900 transition-colors group-hover:text-scarlet-700">
            <span className="truncate">{resource.name}</span>
            {resource.verificationStatus === "verified" && (
              <BadgeCheck
                className="h-4 w-4 shrink-0 text-emerald-500"
                aria-label="Verified link"
              />
            )}
            {resource.verificationStatus === "deprecated" && (
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-amber-500"
                aria-label="Deprecated"
              />
            )}
          </h3>
          <p className="mt-0.5 truncate text-xs text-slate-400">
            {getHostname(resource.url)}
          </p>
        </div>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-slate-300 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-scarlet-600"
          aria-hidden
        />
      </div>

      <p className="mb-4 mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
        {resource.description}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3.5">
        <CategoryBadge category={resource.category} />
        <TypeBadge type={resource.resourceType} />
        <span className="ml-auto">
          <SourceTrustBadge
            sourceType={resource.sourceType}
            verificationStatus={resource.verificationStatus}
          />
        </span>
      </div>
    </Link>
  );
}
