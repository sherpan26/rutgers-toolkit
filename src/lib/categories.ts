import type { CategoryName, ResourceType } from "./types";

/**
 * Presentation metadata for each category.
 *
 * We keep icon (emoji — zero-dependency), a short blurb, and a Tailwind class
 * pair here so every place that renders a category (home grid, badges, filters,
 * detail page) stays visually consistent and is driven by one source of truth.
 */
export interface CategoryMeta {
  name: CategoryName;
  icon: string;
  description: string;
  /** Tailwind classes for the soft "chip" treatment (bg + text + border). */
  accent: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    name: "Transportation",
    icon: "🚌",
    description: "Bus tracking, parking, and getting around campus.",
    accent: "bg-sky-50 text-sky-700 border-sky-200",
  },
  {
    name: "Food",
    icon: "🍕",
    description: "Dining halls, menus, and the best eats near campus.",
    accent: "bg-orange-50 text-orange-700 border-orange-200",
  },
  {
    name: "Academics",
    icon: "📚",
    description: "Course planning, Canvas, grades, and study help.",
    accent: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    name: "Housing",
    icon: "🏠",
    description: "On-campus housing and off-campus apartment hunting.",
    accent: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    name: "Career",
    icon: "💼",
    description: "Internships, job fairs, advising, and Handshake.",
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "Campus Life",
    icon: "🎉",
    description: "Clubs, events, news, and the Rutgers community.",
    accent: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
  },
  {
    name: "Finance",
    icon: "💳",
    description: "Term bills, financial aid, and student accounts.",
    accent: "bg-teal-50 text-teal-700 border-teal-200",
  },
  {
    name: "Safety & Health",
    icon: "🛡️",
    description: "Campus safety, health services, and wellness.",
    accent: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    name: "Tech Tools",
    icon: "🛠️",
    description: "NetID, email, WiFi, and student software.",
    accent: "bg-slate-100 text-slate-700 border-slate-200",
  },
  {
    name: "Official Rutgers Links",
    icon: "🎓",
    description: "Core portals and official university services.",
    accent: "bg-scarlet-50 text-scarlet-700 border-scarlet-200",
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
  icon: string;
}

export const TYPES: TypeMeta[] = [
  { type: "app", label: "App", icon: "📱" },
  { type: "website", label: "Website", icon: "🌐" },
  { type: "guide", label: "Guide", icon: "📝" },
  { type: "extension", label: "Extension", icon: "🧩" },
  { type: "bot", label: "Bot", icon: "🤖" },
  { type: "official", label: "Official", icon: "🏛️" },
];

export const TYPE_MAP: Record<ResourceType, TypeMeta> = TYPES.reduce((acc, t) => {
  acc[t.type] = t;
  return acc;
}, {} as Record<ResourceType, TypeMeta>);

export function getTypeMeta(type: ResourceType): TypeMeta {
  return TYPE_MAP[type];
}
