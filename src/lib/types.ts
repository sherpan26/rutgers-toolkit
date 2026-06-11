/**
 * Core domain types for Rutgers Toolkit.
 *
 * Everything the UI renders flows from the `Resource` shape below. Keeping the
 * unions narrow (instead of `string`) gives us autocomplete + compile-time
 * safety when we build filters, badges, and the mock dataset.
 */

/** The 10 top-level categories shown across the app. */
export type CategoryName =
  | "Transportation"
  | "Food"
  | "Academics"
  | "Housing"
  | "Career"
  | "Campus Life"
  | "Finance"
  | "Safety & Health"
  | "Tech Tools"
  | "Official Rutgers Links";

/** What *kind* of thing a resource is. Drives the "Type" filter + badge. */
export type ResourceType =
  | "app"
  | "website"
  | "guide"
  | "extension"
  | "bot"
  | "official";

/** Where a resource lives / runs. A resource can target several platforms. */
export type Platform =
  | "Web"
  | "iOS"
  | "Android"
  | "Chrome"
  | "Discord"
  | "Cross-platform";

/**
 * A single discoverable resource (app, site, guide, bot, …).
 *
 * `official`  → maintained by Rutgers itself vs. community-built.
 * `verified`  → a human checked the link works & it's legit.
 * `alternatives` → slugs of related resources, rendered on the detail page.
 */
export interface Resource {
  id: string;
  slug: string;
  name: string;
  /** One-line pitch used on cards. */
  description: string;
  /** Optional richer copy shown only on the detail page. */
  longDescription?: string;
  url: string;
  category: CategoryName;
  type: ResourceType;
  platforms: Platform[];
  tags: string[];
  official: boolean;
  verified: boolean;
  featured?: boolean;
  /** ISO date a maintainer last confirmed the resource works. */
  lastChecked: string;
  /** ISO date the resource was added to the toolkit (powers "Recently added"). */
  createdAt: string;
  creator?: string;
  whyUseful?: string;
  /** Slugs of related resources. */
  alternatives?: string[];
}

/** Filter for the official/community/verified control on the Browse page. */
export type StatusFilter = "all" | "official" | "community" | "verified";
