import type { Metadata } from "next";
import { BrowseClient } from "@/components/BrowseClient";
import { CATEGORIES, TYPES } from "@/lib/categories";
import type { CategoryName, ResourceType, StatusFilter } from "@/lib/types";
import { getAllResources } from "@/data/resources";

export const metadata: Metadata = {
  title: "Browse resources",
  description:
    "Search and filter every Rutgers app, website, guide, bot, and official link by category, type, and source.",
};

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.name));
const VALID_TYPES = new Set<string>(TYPES.map((t) => t.type));
const VALID_STATUSES = new Set<string>(["official", "community", "verified"]);

/**
 * Server component. In Next 16 `searchParams` is async — we await it, sanitize
 * the incoming filter values, then hand them to the client filtering island as
 * its initial state. Deep links like /browse?category=Food&status=verified
 * work out of the box; the island keeps the URL in sync from there.
 */
export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    type?: string;
    status?: string;
  }>;
}) {
  const { q, category, type, status } = await searchParams;

  const initialQuery = typeof q === "string" ? q : "";
  const initialCategory: CategoryName | "all" =
    category && VALID_CATEGORIES.has(category)
      ? (category as CategoryName)
      : "all";
  const initialType: ResourceType | "all" =
    type && VALID_TYPES.has(type) ? (type as ResourceType) : "all";
  const initialStatus: StatusFilter =
    status && VALID_STATUSES.has(status) ? (status as StatusFilter) : "all";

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
          Filter by category, type, and source to find exactly what you need.
        </p>
      </header>

      <BrowseClient
        resources={getAllResources()}
        initialQuery={initialQuery}
        initialCategory={initialCategory}
        initialType={initialType}
        initialStatus={initialStatus}
      />
    </div>
  );
}
