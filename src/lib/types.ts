/**
 * Core domain types for Rutgers Toolkit.
 *
 * Information architecture:
 *  - `category`            → what student PROBLEM does this solve?
 *  - `sourceType`          → who OWNS / maintains it?
 *  - `verificationStatus`  → how TRUSTWORTHY / current is it?
 *  - `resourceType`        → what KIND of thing is it?
 *  - `platforms`           → where does it RUN?
 *
 * These axes are deliberately independent: "official" is not a category, and
 * a category says nothing about ownership. Keeping the unions narrow gives us
 * autocomplete + compile-time safety across filters, badges, and mock data.
 */

/** The 10 problem-based categories shown across the app. */
export type CategoryName =
  | "Transportation"
  | "Food & Dining"
  | "Academics"
  | "Registration & Courses"
  | "Housing"
  | "Career"
  | "Campus Life"
  | "Money & Billing"
  | "Safety & Health"
  | "Tech & NetID";

/**
 * Who owns, maintains, or provides the resource.
 *
 * Official Rutgers    → owned/maintained by Rutgers, usually rutgers.edu.
 * Rutgers-affiliated  → not Rutgers-owned, but Rutgers licenses it or
 *                       officially directs students to it (Canvas, Handshake).
 * Community-made      → built by a student, club, alum, or indie developer.
 * Third-party         → useful to Rutgers students but not Rutgers-owned or
 *                       Rutgers-specific (NJ Transit, RateMyProfessors).
 */
export type SourceType =
  | "Official Rutgers"
  | "Rutgers-affiliated"
  | "Community-made"
  | "Third-party";

/** How trustworthy / current the resource is. */
export type VerificationStatus = "verified" | "unverified" | "deprecated";

/** What *kind* of thing a resource is. Drives the "Type" filter + badge. */
export type ResourceType =
  | "website"
  | "app"
  | "extension"
  | "bot"
  | "guide"
  | "portal";

/** Where a resource lives / runs. A resource can target several platforms. */
export type Platform =
  | "Web"
  | "iOS"
  | "Android"
  | "Chrome"
  | "Discord"
  | "PDF"
  | "Other";

/** Which campus the resource is most relevant to. */
export type Campus = "All campuses" | "New Brunswick" | "Newark" | "Camden";

/**
 * A single discoverable resource (app, site, guide, bot, …).
 *
 * `trustNote`     → short affiliation/trust context shown on the detail page,
 *                   e.g. "Canvas is built by Instructure and licensed by
 *                   Rutgers as the official LMS."
 * `lastVerifiedAt`→ ISO date a maintainer last confirmed the link works.
 *                   Omitted for unverified resources.
 * `alternatives`  → slugs of related resources, rendered on the detail page.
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
  sourceType: SourceType;
  verificationStatus: VerificationStatus;
  resourceType: ResourceType;
  platforms: Platform[];
  campus: Campus;
  tags: string[];
  creatorName?: string;
  trustNote?: string;
  whyUseful?: string;
  lastVerifiedAt?: string;
  /** ISO date the resource was added to the toolkit (powers "Recently added"). */
  createdAt: string;
  featured?: boolean;
  popular?: boolean;
  /** Slugs of related resources. */
  alternatives?: string[];
}
