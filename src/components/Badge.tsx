import { getCategoryMeta, getTypeMeta } from "@/lib/categories";
import type { CategoryName, ResourceType } from "@/lib/types";
import { cn } from "@/lib/utils";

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
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        className
      )}
    >
      {children}
    </span>
  );
}

/** Category pill, colored from the category metadata. */
export function CategoryBadge({ category }: { category: CategoryName }) {
  const meta = getCategoryMeta(category);
  return (
    <Badge className={meta.accent}>
      <span aria-hidden>{meta.icon}</span>
      {category}
    </Badge>
  );
}

/** Type pill (App, Website, Guide, …). */
export function TypeBadge({ type }: { type: ResourceType }) {
  const meta = getTypeMeta(type);
  return (
    <Badge className="border-slate-200 bg-white text-slate-600">
      <span aria-hidden>{meta.icon}</span>
      {meta.label}
    </Badge>
  );
}

/** Official (scarlet) vs. Community (slate) source badge. */
export function SourceBadge({ official }: { official: boolean }) {
  return official ? (
    <Badge className="border-scarlet-200 bg-scarlet-50 text-scarlet-700">
      <span aria-hidden>🏛️</span>
      Official
    </Badge>
  ) : (
    <Badge className="border-violet-200 bg-violet-50 text-violet-700">
      <span aria-hidden>👥</span>
      Community
    </Badge>
  );
}

/** Verified checkmark badge (only rendered when verified). */
export function VerifiedBadge() {
  return (
    <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">
      <svg
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-3.5 w-3.5"
        aria-hidden
      >
        <path
          fillRule="evenodd"
          d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.5 7.6a1 1 0 0 1-1.42.006l-3.5-3.5a1 1 0 1 1 1.414-1.414l2.79 2.79 6.796-6.886a1 1 0 0 1 1.414-.006Z"
          clipRule="evenodd"
        />
      </svg>
      Verified
    </Badge>
  );
}
