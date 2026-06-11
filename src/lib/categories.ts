import {
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Bus,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  PartyPopper,
  Puzzle,
  Smartphone,
  UtensilsCrossed,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { CategoryName, ResourceType } from "./types";

/**
 * Presentation metadata for each category.
 *
 * One source of truth for how a category looks everywhere: its lucide icon,
 * a short blurb, the tinted "tile" treatment behind the icon, and the small
 * colored dot used in category chips. Every surface (home grid, cards,
 * badges, detail page) reads from here so the system stays consistent.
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
    description: "Bus tracking, parking, and getting around campus.",
    tile: "bg-sky-50 text-sky-600",
    dot: "bg-sky-500",
  },
  {
    name: "Food",
    icon: UtensilsCrossed,
    description: "Dining halls, menus, and the best eats near campus.",
    tile: "bg-orange-50 text-orange-600",
    dot: "bg-orange-500",
  },
  {
    name: "Academics",
    icon: GraduationCap,
    description: "Course planning, Canvas, grades, and study help.",
    tile: "bg-indigo-50 text-indigo-600",
    dot: "bg-indigo-500",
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
    name: "Finance",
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
    name: "Tech Tools",
    icon: Wrench,
    description: "NetID, email, WiFi, and student software.",
    tile: "bg-slate-100 text-slate-600",
    dot: "bg-slate-500",
  },
  {
    name: "Official Rutgers Links",
    icon: Landmark,
    description: "Core portals and official university services.",
    tile: "bg-scarlet-50 text-scarlet-600",
    dot: "bg-scarlet-600",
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

/** Human-friendly labels + icons for the resource "type" union. */
export interface TypeMeta {
  type: ResourceType;
  label: string;
  icon: LucideIcon;
}

export const TYPES: TypeMeta[] = [
  { type: "app", label: "App", icon: Smartphone },
  { type: "website", label: "Website", icon: Globe },
  { type: "guide", label: "Guide", icon: BookOpen },
  { type: "extension", label: "Extension", icon: Puzzle },
  { type: "bot", label: "Bot", icon: Bot },
  { type: "official", label: "Official", icon: Building2 },
];

export const TYPE_MAP: Record<ResourceType, TypeMeta> = TYPES.reduce((acc, t) => {
  acc[t.type] = t;
  return acc;
}, {} as Record<ResourceType, TypeMeta>);

export function getTypeMeta(type: ResourceType): TypeMeta {
  return TYPE_MAP[type];
}
