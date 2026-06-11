import { BadgeCheck, Landmark, Users } from "lucide-react";
import { getCategoryMeta, getTypeMeta } from "@/lib/categories";
import type { CategoryName, ResourceType } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Badge system.
 *
 * Design rule: taxonomy chips (category, type) stay neutral so they read as
 * metadata; only *trust* chips (official / community / verified) get a tint.
 * This keeps cards information-dense without feeling noisy.
 */

/** Base pill. Everything else here composes it. */
export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        className
      )}
    >
      {children}
    </span>
  );
}

/** Neutral category chip with the category's colored dot. */
export function CategoryBadge({ category }: { category: CategoryName }) {
  const meta = getCategoryMeta(category);
  return (
    <Badge className="border-slate-200 bg-white text-slate-600">
      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} aria-hidden />
      {category}
    </Badge>
  );
}

/** Neutral type chip (App, Website, Guide, …) with its lucide icon. */
export function TypeBadge({ type }: { type: ResourceType }) {
  const meta = getTypeMeta(type);
  const Icon = meta.icon;
  return (
    <Badge className="border-slate-200 bg-slate-50 text-slate-600">
      <Icon className="h-3 w-3" strokeWidth={2} aria-hidden />
      {meta.label}
    </Badge>
  );
}

/** Official (scarlet) vs. Community (violet) source badge — a trust signal. */
export function SourceBadge({ official }: { official: boolean }) {
  return official ? (
    <Badge className="border-scarlet-200/70 bg-scarlet-50 text-scarlet-700">
      <Landmark className="h-3 w-3" strokeWidth={2} aria-hidden />
      Official
    </Badge>
  ) : (
    <Badge className="border-violet-200 bg-violet-50 text-violet-700">
      <Users className="h-3 w-3" strokeWidth={2} aria-hidden />
      Community
    </Badge>
  );
}

/** Verified checkmark badge (only rendered when verified). */
export function VerifiedBadge() {
  return (
    <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">
      <BadgeCheck className="h-3 w-3" strokeWidth={2} aria-hidden />
      Verified
    </Badge>
  );
}
