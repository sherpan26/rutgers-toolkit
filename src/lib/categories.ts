import {
  AlertTriangle,
  BadgeCheck,
  BadgePercent,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Bus,
  ClipboardList,
  ExternalLink,
  Globe,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Home,
  KeyRound,
  Landmark,
  LayoutDashboard,
  PartyPopper,
  Puzzle,
  Smartphone,
  Users,
  UtensilsCrossed,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type {
  CategoryName,
  PerkEligibility,
  PerkType,
  Platform,
  RedemptionMethod,
  ResourceType,
  SourceType,
  VerificationStatus,
} from "./types";

/* ───────────────────────────── Categories ──────────────────────────────
 * Categories answer "what student problem does this solve?" — never who
 * owns the resource. Ownership lives in the SOURCES metadata below.
 */
export interface CategoryMeta {
  name: CategoryName;
  icon: LucideIcon;
  description: string;
  /** Icon tile treatment — background tint + icon color. */
  tile: string;
  /** Colored dot used in the neutral category chip. */
  dot: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    name: "Transportation",
    icon: Bus,
    description: "Bus tracking, parking, trains, and getting around.",
    tile: "bg-sky-50 text-sky-600",
    dot: "bg-sky-500",
  },
  {
    name: "Food & Dining",
    icon: UtensilsCrossed,
    description: "Dining halls, menus, and eating well on a budget.",
    tile: "bg-orange-50 text-orange-600",
    dot: "bg-orange-500",
  },
  {
    name: "Academics",
    icon: GraduationCap,
    description: "Canvas, degree progress, grades, and study help.",
    tile: "bg-indigo-50 text-indigo-600",
    dot: "bg-indigo-500",
  },
  {
    name: "Registration & Courses",
    icon: ClipboardList,
    description: "Course search, seat alerts, and picking professors.",
    tile: "bg-purple-50 text-purple-600",
    dot: "bg-purple-500",
  },
  {
    name: "Housing",
    icon: Home,
    description: "On-campus housing and off-campus apartment hunting.",
    tile: "bg-amber-50 text-amber-600",
    dot: "bg-amber-500",
  },
  {
    name: "Career",
    icon: Briefcase,
    description: "Internships, job fairs, advising, and Handshake.",
    tile: "bg-emerald-50 text-emerald-600",
    dot: "bg-emerald-500",
  },
  {
    name: "Campus Life",
    icon: PartyPopper,
    description: "Clubs, events, news, and the Rutgers community.",
    tile: "bg-fuchsia-50 text-fuchsia-600",
    dot: "bg-fuchsia-500",
  },
  {
    name: "Money & Billing",
    icon: Wallet,
    description: "Term bills, financial aid, and student accounts.",
    tile: "bg-teal-50 text-teal-600",
    dot: "bg-teal-500",
  },
  {
    name: "Safety & Health",
    icon: HeartPulse,
    description: "Campus safety, health services, and wellness.",
    tile: "bg-rose-50 text-rose-600",
    dot: "bg-rose-500",
  },
  {
    name: "Tech & NetID",
    icon: KeyRound,
    description: "NetID, email, WiFi, portals, and student software.",
    tile: "bg-slate-100 text-slate-600",
    dot: "bg-slate-500",
  },
  {
    name: "Student Perks",
    icon: BadgePercent,
    description: "Free access, discounts, and benefits you already qualify for.",
    tile: "bg-cyan-50 text-cyan-600",
    dot: "bg-cyan-500",
  },
];

/** Quick lookup by category name. */
export const CATEGORY_MAP: Record<CategoryName, CategoryMeta> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.name] = c;
    return acc;
  },
  {} as Record<CategoryName, CategoryMeta>
);

export function getCategoryMeta(name: CategoryName): CategoryMeta {
  return CATEGORY_MAP[name];
}

/* ─────────────────────────── Source / ownership ─────────────────────────
 * Who owns or maintains a resource — the trust axis. Rendered as tinted
 * chips so trust signals stand apart from neutral taxonomy chips.
 */
export interface SourceMeta {
  type: SourceType;
  icon: LucideIcon;
  /** One-line definition shown in trust panels and the homepage strip. */
  description: string;
  /** Tinted chip classes (border + bg + text). */
  chip: string;
  /** Icon tile treatment for trust panels. */
  tile: string;
}

export const SOURCES: SourceMeta[] = [
  {
    type: "Official Rutgers",
    icon: Landmark,
    description: "Owned and maintained by Rutgers — usually a rutgers.edu domain.",
    chip: "border-scarlet-200/70 bg-scarlet-50 text-scarlet-700",
    tile: "bg-scarlet-50 text-scarlet-600",
  },
  {
    type: "Rutgers-affiliated",
    icon: Building2,
    description:
      "Licensed or officially adopted by Rutgers, like Canvas or Handshake.",
    chip: "border-blue-200 bg-blue-50 text-blue-700",
    tile: "bg-blue-50 text-blue-600",
  },
  {
    type: "Community-made",
    icon: Users,
    description: "Built by students, clubs, alumni, or independent developers.",
    chip: "border-violet-200 bg-violet-50 text-violet-700",
    tile: "bg-violet-50 text-violet-600",
  },
  {
    type: "Third-party",
    icon: ExternalLink,
    description:
      "Useful for Rutgers students, but not Rutgers-owned or Rutgers-specific.",
    chip: "border-slate-200 bg-slate-100 text-slate-600",
    tile: "bg-slate-100 text-slate-600",
  },
];

export const SOURCE_MAP: Record<SourceType, SourceMeta> = SOURCES.reduce(
  (acc, s) => {
    acc[s.type] = s;
    return acc;
  },
  {} as Record<SourceType, SourceMeta>
);

export function getSourceMeta(type: SourceType): SourceMeta {
  return SOURCE_MAP[type];
}

/* ───────────────────────────── Verification ────────────────────────────── */
export interface VerificationMeta {
  status: VerificationStatus;
  label: string;
  icon: LucideIcon;
  chip: string;
}

export const VERIFICATIONS: VerificationMeta[] = [
  {
    status: "verified",
    label: "Verified",
    icon: BadgeCheck,
    chip: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  {
    status: "unverified",
    label: "Unverified",
    icon: HelpCircle,
    chip: "border-slate-200 bg-slate-50 text-slate-500",
  },
  {
    status: "deprecated",
    label: "Deprecated",
    icon: AlertTriangle,
    chip: "border-amber-200 bg-amber-50 text-amber-700",
  },
];

export const VERIFICATION_MAP: Record<VerificationStatus, VerificationMeta> =
  VERIFICATIONS.reduce((acc, v) => {
    acc[v.status] = v;
    return acc;
  }, {} as Record<VerificationStatus, VerificationMeta>);

export function getVerificationMeta(status: VerificationStatus): VerificationMeta {
  return VERIFICATION_MAP[status];
}

/* ─────────────────────────────── Types ─────────────────────────────────── */
export interface TypeMeta {
  type: ResourceType;
  label: string;
  icon: LucideIcon;
}

export const TYPES: TypeMeta[] = [
  { type: "website", label: "Website", icon: Globe },
  { type: "app", label: "App", icon: Smartphone },
  { type: "extension", label: "Extension", icon: Puzzle },
  { type: "bot", label: "Bot", icon: Bot },
  { type: "guide", label: "Guide", icon: BookOpen },
  { type: "portal", label: "Portal", icon: LayoutDashboard },
];

export const TYPE_MAP: Record<ResourceType, TypeMeta> = TYPES.reduce((acc, t) => {
  acc[t.type] = t;
  return acc;
}, {} as Record<ResourceType, TypeMeta>);

export function getTypeMeta(type: ResourceType): TypeMeta {
  return TYPE_MAP[type];
}

/* ────────────────────────────── Platforms ──────────────────────────────── */
export const PLATFORMS: Platform[] = [
  "Web",
  "iOS",
  "Android",
  "Chrome",
  "Discord",
  "PDF",
  "Other",
];

/* ─────────────────────────── Student Perk options ────────────────────────
 * Option lists for the submit form and any perk UI. Kept here so the data
 * model, form, and badges all agree on the exact strings.
 */
export const PERK_TYPES: PerkType[] = [
  "Free Access",
  "Student Discount",
  "Included with Tuition",
  "Campus Freebie",
  "Software License",
  "Limited-Time Deal",
];

export const PERK_ELIGIBILITIES: PerkEligibility[] = [
  "Rutgers NetID",
  ".edu email",
  "Rutgers student ID",
  "All college students",
  "Rutgers students",
];

export const REDEMPTION_METHODS: RedemptionMethod[] = [
  "Login with NetID",
  "Verify student email",
  "Show student ID",
  "Use Rutgers portal",
  "Visit provider site",
];
