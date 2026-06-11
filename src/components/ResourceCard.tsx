import Link from "next/link";
import { getCategoryMeta } from "@/lib/categories";
import type { Resource } from "@/lib/types";
import { getHostname } from "@/lib/utils";
import { CategoryBadge, SourceBadge, TypeBadge, VerifiedBadge } from "./Badge";

/**
 * The primary unit of the UI. A clickable card linking to the resource's
 * detail page, used on the home page and the browse grid alike.
 */
export function ResourceCard({ resource }: { resource: Resource }) {
  const meta = getCategoryMeta(resource.category);

  return (
    <Link
      href={`/resource/${resource.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-scarlet-500"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-2xl"
          aria-hidden
        >
          {meta.icon}
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {resource.verified && <VerifiedBadge />}
          <SourceBadge official={resource.official} />
        </div>
      </div>

      <h3 className="mt-4 text-base font-semibold text-slate-900 group-hover:text-scarlet-700">
        {resource.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
        {resource.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <CategoryBadge category={resource.category} />
        <TypeBadge type={resource.type} />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400">
        <span className="truncate">{getHostname(resource.url)}</span>
        <span className="font-medium text-scarlet-600 opacity-0 transition-opacity group-hover:opacity-100">
          View →
        </span>
      </div>
    </Link>
  );
}
