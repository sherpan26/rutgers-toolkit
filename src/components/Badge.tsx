import { BadgePercent } from "lucide-react";
import {
  getCategoryMeta,
  getSourceMeta,
  getTypeMeta,
  getVerificationMeta,
} from "@/lib/categories";
import type {
  CategoryName,
  PerkType,
  ResourceType,
  SourceType,
  VerificationStatus,
} from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Badge system.
 *
 * Design rule: taxonomy chips (category, type) stay neutral so they read as
 * metadata; tinted chips are reserved for *trust* (source + verification).
 * Cards show one combined trust chip ("Official Rutgers · Verified") instead
 * of several loud badges; the detail page can show them separately.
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

/** Neutral type chip (Website, App, Guide, …) with its lucide icon. */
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

/** Standalone source/ownership chip (used on the detail page header). */
export function SourceBadge({ sourceType }: { sourceType: SourceType }) {
  const meta = getSourceMeta(sourceType);
  const Icon = meta.icon;
  return (
    <Badge className={meta.chip}>
      <Icon className="h-3 w-3" strokeWidth={2} aria-hidden />
      {sourceType}
    </Badge>
  );
}

/** Standalone verification chip (used on the detail page header). */
export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const meta = getVerificationMeta(status);
  const Icon = meta.icon;
  return (
    <Badge className={meta.chip}>
      <Icon className="h-3 w-3" strokeWidth={2} aria-hidden />
      {meta.label}
    </Badge>
  );
}

/** Perk-type chip ("Free Access", "Student Discount", …) in the perks tint. */
export function PerkTypeBadge({ perkType }: { perkType: PerkType }) {
  return (
    <Badge className="border-cyan-200 bg-cyan-50 text-cyan-700">
      <BadgePercent className="h-3 w-3" strokeWidth={2} aria-hidden />
      {perkType}
    </Badge>
  );
}

/**
 * Combined trust chip for cards: "Official Rutgers · Verified".
 * Tinted by source — except Deprecated, where the warning tint wins so the
 * caution reads first.
 */
export function SourceTrustBadge({
  sourceType,
  verificationStatus,
}: {
  sourceType: SourceType;
  verificationStatus: VerificationStatus;
}) {
  const source = getSourceMeta(sourceType);
  const verification = getVerificationMeta(verificationStatus);
  const Icon = source.icon;
  const chip =
    verificationStatus === "deprecated" ? verification.chip : source.chip;

  return (
    <Badge className={chip}>
      <Icon className="h-3 w-3" strokeWidth={2} aria-hidden />
      {sourceType} · {verification.label}
    </Badge>
  );
}
