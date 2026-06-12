import type { Metadata } from "next";
import {
  BrowseClient,
  type BrowseInitialFilters,
} from "@/components/BrowseClient";
import { CATEGORIES, PLATFORMS, SOURCES, TYPES } from "@/lib/categories";
import type {
  CategoryName,
  Platform,
  ResourceType,
  SourceType,
  VerificationStatus,
} from "@/lib/types";
import { getAllResources } from "@/data/resources";

export const metadata: Metadata = {
  title: "Browse resources",
  description:
    "Search and filter every Rutgers app, website, guide, bot, and portal by category, source, type, platform, and verification status.",
};

/** Case-insensitive lookup so deep links like ?type=App still resolve. */
function match<T extends string>(
  value: string | undefined,
  valid: readonly T[]
): T | "all" {
  if (!value) return "all";
  const hit = valid.find((v) => v.toLowerCase() === value.toLowerCase());
  return hit ?? "all";
}

const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);
const SOURCE_NAMES = SOURCES.map((s) => s.type);
const TYPE_NAMES = TYPES.map((t) => t.type);
const STATUS_NAMES: VerificationStatus[] = ["verified", "unverified", "deprecated"];

/**
 * Server component. In Next 16 `searchParams` is async — we await it, sanitize
 * the incoming filter values (case-insensitively), then hand them to the
 * client filtering island as its initial state. Deep links like
 * /browse?category=Transportation&source=Rutgers-affiliated&type=App&status=verified
 * work out of the box; the island keeps the URL in sync from there.
 */
export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    source?: string;
    type?: string;
    platform?: string;
    status?: string;
  }>;
}) {
  const { q, category, source, type, platform, status } = await searchParams;

  const initial: BrowseInitialFilters = {
    query: typeof q === "string" ? q : "",
    category: match<CategoryName>(category, CATEGORY_NAMES),
    source: match<SourceType>(source, SOURCE_NAMES),
    type: match<ResourceType>(type, TYPE_NAMES),
    platform: match<Platform>(platform, PLATFORMS),
    verification: match<VerificationStatus>(status, STATUS_NAMES),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-scarlet-600">
          Directory
        </p>
        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900">
          Browse resources
        </h1>
        <p className="mt-1.5 text-slate-500">
          Filter by what you need, who maintains it, and how it&apos;s verified.
        </p>
      </header>

      <BrowseClient resources={getAllResources()} initial={initial} />
    </div>
  );
}
