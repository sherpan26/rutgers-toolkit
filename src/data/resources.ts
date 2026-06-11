import type { CategoryName, Resource, ResourceType, StatusFilter } from "@/lib/types";

/**
 * Mock dataset (no backend yet).
 *
 * This is intentionally the single source of truth for resources. When Supabase
 * is added later, only the helper functions at the bottom of this file need to
 * change to async queries — the components consuming them stay the same.
 */
export const RESOURCES: Resource[] = [
  // ───────────────────────────── Transportation ─────────────────────────────
  {
    id: "r-passio-go",
    slug: "passio-go-rutgers-buses",
    name: "Passio GO! — Rutgers Buses",
    description: "Live Rutgers bus tracking with real-time arrivals and route maps.",
    longDescription:
      "The official real-time tracker for the Rutgers campus bus system used by DOTS. See exactly where the EE, REXL, F, H, and other buses are, get arrival predictions for your stop, and plan trips between College Ave, Busch, Livingston, Cook/Douglass, and downtown New Brunswick.",
    url: "https://passiogo.com",
    category: "Transportation",
    type: "app",
    platforms: ["iOS", "Android", "Web"],
    tags: ["bus", "shuttle", "tracking", "dots", "commute"],
    official: true,
    verified: true,
    featured: true,
    lastChecked: "2026-06-05",
    createdAt: "2025-08-21",
    creator: "Rutgers DOTS",
    whyUseful: "Stops the guessing game of when the next bus actually shows up.",
    alternatives: ["nj-transit-app", "rutgers-dots-parking"],
  },
  {
    id: "r-nj-transit",
    slug: "nj-transit-app",
    name: "NJ Transit Mobile App",
    description: "Buy train tickets and check NEC schedules to NYC, Newark, and beyond.",
    url: "https://www.njtransit.com/mobile-app",
    category: "Transportation",
    type: "app",
    platforms: ["iOS", "Android"],
    tags: ["train", "nyc", "northeast corridor", "tickets", "commute"],
    official: false,
    verified: true,
    lastChecked: "2026-05-30",
    createdAt: "2025-09-02",
    creator: "NJ Transit",
    whyUseful: "The New Brunswick station is steps from College Ave — this gets you to NYC.",
    alternatives: ["passio-go-rutgers-buses"],
  },
  {
    id: "r-dots-parking",
    slug: "rutgers-dots-parking",
    name: "Rutgers DOTS — Parking & Permits",
    description: "Buy parking permits, view lot maps, and check daily parking rules.",
    url: "https://ipo.rutgers.edu/dots",
    category: "Transportation",
    type: "website",
    platforms: ["Web"],
    tags: ["parking", "permit", "lots", "dots", "car"],
    official: true,
    verified: true,
    lastChecked: "2026-05-22",
    createdAt: "2025-07-14",
    creator: "Rutgers DOTS",
    whyUseful: "Avoid a ticket — know exactly where and when you're allowed to park.",
    alternatives: ["passio-go-rutgers-buses"],
  },

  // ─────────────────────────────────── Food ─────────────────────────────────
  {
    id: "r-dining-menus",
    slug: "rutgers-dining-menus",
    name: "Rutgers Dining Menus",
    description: "Daily dining hall menus, hours, and nutrition for all four campuses.",
    longDescription:
      "Check what's cooking at Brower Commons, Livingston, Busch, and Neilson dining halls before you swipe in. Includes allergen and nutrition info, hours of operation, and special meal events.",
    url: "https://food.rutgers.edu",
    category: "Food",
    type: "website",
    platforms: ["Web"],
    tags: ["dining hall", "menu", "meal swipe", "brower", "livingston"],
    official: true,
    verified: true,
    lastChecked: "2026-06-02",
    createdAt: "2025-08-30",
    creator: "Rutgers Dining Services",
    whyUseful: "Decide which dining hall is worth the walk before you leave.",
    alternatives: ["best-cheap-eats-near-rutgers", "rutgers-food-pantry"],
  },
  {
    id: "r-cheap-eats",
    slug: "best-cheap-eats-near-rutgers",
    name: "Best Cheap Eats Near Rutgers",
    description: "A student-made guide to the best budget food around New Brunswick.",
    url: "https://www.reddit.com/r/rutgers/wiki/food",
    category: "Food",
    type: "guide",
    platforms: ["Web"],
    tags: ["budget", "grease trucks", "easton ave", "restaurants", "student guide"],
    official: false,
    verified: false,
    lastChecked: "2026-06-01",
    createdAt: "2026-06-01",
    creator: "r/rutgers community",
    whyUseful: "Crowd-sourced picks for eating well on a student budget.",
    alternatives: ["rutgers-dining-menus", "reddit-r-rutgers"],
  },
  {
    id: "r-food-pantry",
    slug: "rutgers-food-pantry",
    name: "Rutgers Student Food Pantry",
    description: "Free groceries and essentials for any student facing food insecurity.",
    url: "https://ruoffcampus.rutgers.edu/food",
    category: "Food",
    type: "website",
    platforms: ["Web"],
    tags: ["food pantry", "free", "support", "groceries", "basic needs"],
    official: true,
    verified: true,
    lastChecked: "2026-05-28",
    createdAt: "2026-05-20",
    creator: "Rutgers Off-Campus Living & Community Partnerships",
    whyUseful: "No-questions-asked support when money's tight — every student qualifies.",
    alternatives: ["rutgers-dining-menus"],
  },

  // ───────────────────────────────── Academics ──────────────────────────────
  {
    id: "r-canvas",
    slug: "canvas-rutgers",
    name: "Canvas @ Rutgers",
    description: "The official LMS for assignments, grades, lectures, and course content.",
    longDescription:
      "Canvas is where your courses live — submit assignments, watch recorded lectures, take quizzes, message instructors, and track your grades. Log in with your NetID. Mobile apps are available for both iOS and Android.",
    url: "https://canvas.rutgers.edu",
    category: "Academics",
    type: "official",
    platforms: ["Web", "iOS", "Android"],
    tags: ["lms", "canvas", "grades", "assignments", "lectures"],
    official: true,
    verified: true,
    featured: true,
    lastChecked: "2026-06-08",
    createdAt: "2025-01-12",
    creator: "Rutgers Teaching & Learning",
    whyUseful: "The hub for nearly every class — you'll check it daily.",
    alternatives: ["schedule-of-classes", "degree-navigator"],
  },
  {
    id: "r-soc",
    slug: "schedule-of-classes",
    name: "Schedule of Classes & Planner",
    description: "Search course sections, check open seats, and build your semester schedule.",
    longDescription:
      "Browse every section offered each term with real-time seat counts, meeting times, locations, and the instructor. Use the Schedule Planner to generate conflict-free timetables before your registration window opens.",
    url: "https://classes.rutgers.edu",
    category: "Academics",
    type: "website",
    platforms: ["Web"],
    tags: ["registration", "courses", "schedule planner", "seats", "webreg"],
    official: true,
    verified: true,
    featured: true,
    lastChecked: "2026-06-06",
    createdAt: "2025-03-18",
    creator: "Rutgers Office of the Registrar",
    whyUseful: "Plan a clean schedule and pounce the second a seat opens up.",
    alternatives: ["canvas-rutgers", "course-sniper-bot", "csp-seat-checker-extension"],
  },
  {
    id: "r-rmp",
    slug: "ratemyprofessors-rutgers",
    name: "RateMyProfessors — Rutgers",
    description: "Student reviews and ratings to help you pick the right professor.",
    url: "https://www.ratemyprofessors.com/school/825",
    category: "Academics",
    type: "website",
    platforms: ["Web"],
    tags: ["professors", "reviews", "ratings", "registration", "courses"],
    official: false,
    verified: true,
    lastChecked: "2026-05-25",
    createdAt: "2025-04-09",
    creator: "RateMyProfessors",
    whyUseful: "Two sections, same class — this tells you which professor to take.",
    alternatives: ["schedule-of-classes", "canvas-rutgers"],
  },
  {
    id: "r-course-sniper",
    slug: "course-sniper-bot",
    name: "Course Sniper Bot",
    description: "A Discord bot that pings you the moment a closed section opens up.",
    url: "https://github.com/rutgers/sniper",
    category: "Academics",
    type: "bot",
    platforms: ["Discord"],
    tags: ["registration", "seats", "discord", "notifications", "snipe"],
    official: false,
    verified: false,
    lastChecked: "2026-06-09",
    createdAt: "2026-06-08",
    creator: "Rutgers student devs",
    whyUseful: "Stop refreshing WebReg — get a DM the instant a seat frees up.",
    alternatives: ["schedule-of-classes", "csp-seat-checker-extension"],
  },

  // ────────────────────────────────── Housing ───────────────────────────────
  {
    id: "r-offcampus",
    slug: "rutgers-off-campus-housing",
    name: "Rutgers Off-Campus Living",
    description: "Verified apartment listings, roommate finder, and lease guidance.",
    url: "https://ruoffcampus.rutgers.edu",
    category: "Housing",
    type: "website",
    platforms: ["Web"],
    tags: ["apartments", "lease", "roommates", "new brunswick", "rent"],
    official: true,
    verified: true,
    lastChecked: "2026-05-29",
    createdAt: "2025-10-03",
    creator: "Rutgers Off-Campus Living & Community Partnerships",
    whyUseful: "Landlord listings and lease tips vetted for students, not Craigslist roulette.",
    alternatives: ["rutgers-residence-life"],
  },
  {
    id: "r-reslife",
    slug: "rutgers-residence-life",
    name: "Rutgers Residence Life",
    description: "Apply for on-campus housing, pick a room, and manage your assignment.",
    url: "https://reslife.rutgers.edu",
    category: "Housing",
    type: "website",
    platforms: ["Web"],
    tags: ["dorms", "housing", "room selection", "on-campus", "ra"],
    official: true,
    verified: true,
    lastChecked: "2026-05-27",
    createdAt: "2025-09-19",
    creator: "Rutgers Residence Life",
    whyUseful: "Everything for dorm applications and room selection in one portal.",
    alternatives: ["rutgers-off-campus-housing"],
  },

  // ─────────────────────────────────── Career ───────────────────────────────
  {
    id: "r-handshake",
    slug: "handshake-rutgers",
    name: "Handshake @ Rutgers",
    description: "The official portal for jobs, internships, and career fairs.",
    longDescription:
      "Handshake is where employers post roles specifically for Rutgers students and alumni. Apply to internships and jobs, register for career fairs and on-campus interviews, and book appointments with career advisors.",
    url: "https://rutgers.joinhandshake.com",
    category: "Career",
    type: "official",
    platforms: ["Web", "iOS", "Android"],
    tags: ["jobs", "internships", "career fair", "recruiting", "handshake"],
    official: true,
    verified: true,
    featured: true,
    lastChecked: "2026-06-04",
    createdAt: "2025-02-26",
    creator: "Rutgers University Career Services",
    whyUseful: "Employers post here *because* they want to hire Rutgers students.",
    alternatives: ["rutgers-career-services"],
  },
  {
    id: "r-career-services",
    slug: "rutgers-career-services",
    name: "Rutgers Career Services",
    description: "Résumé reviews, advising appointments, and career prep workshops.",
    url: "https://careers.rutgers.edu",
    category: "Career",
    type: "website",
    platforms: ["Web"],
    tags: ["resume", "advising", "interview prep", "workshops", "career"],
    official: true,
    verified: true,
    lastChecked: "2026-05-24",
    createdAt: "2025-05-11",
    creator: "Rutgers University Career Services",
    whyUseful: "Free résumé reviews and mock interviews you've already paid for in tuition.",
    alternatives: ["handshake-rutgers"],
  },

  // ───────────────────────────────── Campus Life ────────────────────────────
  {
    id: "r-getinvolved",
    slug: "rutgers-getinvolved",
    name: "getINVOLVED",
    description: "Discover 800+ student organizations and campus events to join.",
    url: "https://rutgers.campuslabs.com/engage",
    category: "Campus Life",
    type: "website",
    platforms: ["Web"],
    tags: ["clubs", "organizations", "events", "involvement", "community"],
    official: true,
    verified: true,
    lastChecked: "2026-05-31",
    createdAt: "2025-08-08",
    creator: "Rutgers Student Affairs",
    whyUseful: "The fastest way to find your people among 800+ clubs.",
    alternatives: ["reddit-r-rutgers", "daily-targum"],
  },
  {
    id: "r-reddit",
    slug: "reddit-r-rutgers",
    name: "r/rutgers",
    description: "The unofficial student subreddit for advice, memes, and real talk.",
    url: "https://www.reddit.com/r/rutgers",
    category: "Campus Life",
    type: "website",
    platforms: ["Web"],
    tags: ["reddit", "community", "advice", "memes", "discussion"],
    official: false,
    verified: true,
    lastChecked: "2026-06-03",
    createdAt: "2025-06-15",
    creator: "r/rutgers community",
    whyUseful: "Honest student answers to questions the official sites won't touch.",
    alternatives: ["daily-targum", "rutgers-getinvolved"],
  },
  {
    id: "r-targum",
    slug: "daily-targum",
    name: "The Daily Targum",
    description: "Rutgers' independent student newspaper — campus news and sports.",
    url: "https://dailytargum.com",
    category: "Campus Life",
    type: "website",
    platforms: ["Web"],
    tags: ["news", "sports", "student journalism", "campus", "targum"],
    official: false,
    verified: true,
    lastChecked: "2026-05-28",
    createdAt: "2026-05-28",
    creator: "The Daily Targum",
    whyUseful: "Student-run reporting on what's actually happening on campus.",
    alternatives: ["reddit-r-rutgers", "rutgers-getinvolved"],
  },

  // ─────────────────────────────────── Finance ──────────────────────────────
  {
    id: "r-term-bill",
    slug: "rutgers-term-bill",
    name: "Student Accounts & Term Bill",
    description: "View your term bill, make payments, and set up payment plans.",
    url: "https://studentabc.rutgers.edu",
    category: "Finance",
    type: "website",
    platforms: ["Web"],
    tags: ["term bill", "tuition", "payments", "student account", "billing"],
    official: true,
    verified: true,
    lastChecked: "2026-05-26",
    createdAt: "2025-07-30",
    creator: "Rutgers Student Accounting",
    whyUseful: "Pay on time and avoid the dreaded registration hold.",
    alternatives: ["rutgers-financial-aid"],
  },
  {
    id: "r-finaid",
    slug: "rutgers-financial-aid",
    name: "Rutgers Financial Aid",
    description: "Track your aid status, accept awards, and find scholarships.",
    url: "https://financialaid.rutgers.edu",
    category: "Finance",
    type: "website",
    platforms: ["Web"],
    tags: ["financial aid", "fafsa", "scholarships", "loans", "grants"],
    official: true,
    verified: true,
    lastChecked: "2026-05-23",
    createdAt: "2025-04-22",
    creator: "Rutgers Office of Financial Aid",
    whyUseful: "Know exactly what aid you have and what you still need to submit.",
    alternatives: ["rutgers-term-bill"],
  },

  // ──────────────────────────────── Safety & Health ─────────────────────────
  {
    id: "r-guardian",
    slug: "rupd-guardian-app",
    name: "Rutgers Guardian Safety App",
    description: "Safety timer, emergency call, and tip line straight to RUPD.",
    longDescription:
      "Set a safety timer when walking home and have your chosen contacts (or RUPD) alerted if it expires. Call or text the Rutgers Police directly, submit anonymous tips, and share your location during an emergency.",
    url: "https://publicsafety.rutgers.edu/guardian",
    category: "Safety & Health",
    type: "app",
    platforms: ["iOS", "Android"],
    tags: ["safety", "emergency", "rupd", "police", "guardian"],
    official: true,
    verified: true,
    featured: true,
    lastChecked: "2026-06-07",
    createdAt: "2025-09-05",
    creator: "Rutgers University Police Department",
    whyUseful: "A one-tap lifeline and safety timer for late nights on campus.",
    alternatives: ["rutgers-student-health", "rutgers-caps-counseling"],
  },
  {
    id: "r-student-health",
    slug: "rutgers-student-health",
    name: "Rutgers Student Health",
    description: "Book medical appointments, immunizations, and health services.",
    url: "https://health.rutgers.edu",
    category: "Safety & Health",
    type: "website",
    platforms: ["Web"],
    tags: ["health", "doctor", "appointments", "immunization", "clinic"],
    official: true,
    verified: true,
    lastChecked: "2026-05-21",
    createdAt: "2025-08-14",
    creator: "Rutgers Student Health",
    whyUseful: "On-campus care without leaving for an off-campus clinic.",
    alternatives: ["rutgers-caps-counseling", "rupd-guardian-app"],
  },
  {
    id: "r-caps",
    slug: "rutgers-caps-counseling",
    name: "CAPS — Counseling & Mental Health",
    description: "Free, confidential counseling and 24/7 mental health support.",
    url: "https://health.rutgers.edu/medical-counseling-services/counseling",
    category: "Safety & Health",
    type: "website",
    platforms: ["Web"],
    tags: ["mental health", "counseling", "therapy", "wellness", "support"],
    official: true,
    verified: true,
    lastChecked: "2026-05-20",
    createdAt: "2025-10-17",
    creator: "Rutgers CAPS",
    whyUseful: "Confidential support that's already included in your student fees.",
    alternatives: ["rutgers-student-health"],
  },

  // ────────────────────────────────── Tech Tools ────────────────────────────
  {
    id: "r-netid",
    slug: "rutgers-netid-management",
    name: "NetID Account Management",
    description: "Create, recover, and manage your Rutgers NetID and password.",
    url: "https://netid.rutgers.edu",
    category: "Tech Tools",
    type: "website",
    platforms: ["Web"],
    tags: ["netid", "password", "account", "login", "duo"],
    official: true,
    verified: true,
    lastChecked: "2026-06-01",
    createdAt: "2025-07-01",
    creator: "Rutgers OIT",
    whyUseful: "Your NetID unlocks everything — fix login problems here first.",
    alternatives: ["scarletapps-google", "eduroam-wifi-setup"],
  },
  {
    id: "r-eduroam",
    slug: "eduroam-wifi-setup",
    name: "eduroam WiFi Setup Guide",
    description: "Step-by-step setup for the secure campus WiFi on any device.",
    url: "https://oit.rutgers.edu/eduroam",
    category: "Tech Tools",
    type: "guide",
    platforms: ["Web", "Cross-platform"],
    tags: ["wifi", "eduroam", "internet", "oit", "setup"],
    official: true,
    verified: true,
    lastChecked: "2026-05-19",
    createdAt: "2026-05-15",
    creator: "Rutgers OIT",
    whyUseful: "Connect once to eduroam and your device auto-joins across campus.",
    alternatives: ["rutgers-netid-management"],
  },
  {
    id: "r-seat-checker",
    slug: "csp-seat-checker-extension",
    name: "CSP Seat Checker (Browser Extension)",
    description: "A Chrome extension that highlights open seats right in the Schedule of Classes.",
    url: "https://chrome.google.com/webstore/detail/rutgers-seat-checker",
    category: "Tech Tools",
    type: "extension",
    platforms: ["Chrome"],
    tags: ["chrome extension", "seats", "registration", "courses", "productivity"],
    official: false,
    verified: false,
    lastChecked: "2026-06-05",
    createdAt: "2026-06-05",
    creator: "Rutgers student devs",
    whyUseful: "See open vs. closed sections at a glance without extra clicks.",
    alternatives: ["schedule-of-classes", "course-sniper-bot"],
  },

  // ─────────────────────────── Official Rutgers Links ───────────────────────
  {
    id: "r-myrutgers",
    slug: "myrutgers-portal",
    name: "myRutgers Portal",
    description: "Your personalized dashboard linking every Rutgers service in one place.",
    longDescription:
      "myRutgers is the single front door to your university life: registration, grades, term bill, email, Canvas, and dozens of other services surface as customizable widgets on one dashboard. If you only bookmark one Rutgers link, make it this one.",
    url: "https://my.rutgers.edu",
    category: "Official Rutgers Links",
    type: "official",
    platforms: ["Web"],
    tags: ["portal", "dashboard", "myrutgers", "services", "login"],
    official: true,
    verified: true,
    featured: true,
    lastChecked: "2026-06-09",
    createdAt: "2025-01-05",
    creator: "Rutgers OIT",
    whyUseful: "One dashboard that ties together every other service on this list.",
    alternatives: ["scarletapps-google", "degree-navigator", "rutgers-netid-management"],
  },
  {
    id: "r-scarletapps",
    slug: "scarletapps-google",
    name: "ScarletApps (Google Workspace)",
    description: "Your Rutgers Gmail, Drive, Calendar, and Docs powered by Google.",
    url: "https://scarletapps.rutgers.edu",
    category: "Official Rutgers Links",
    type: "official",
    platforms: ["Web"],
    tags: ["email", "gmail", "google drive", "calendar", "scarletmail"],
    official: true,
    verified: true,
    lastChecked: "2026-05-30",
    createdAt: "2025-06-28",
    creator: "Rutgers OIT",
    whyUseful: "Official Rutgers email and unlimited-ish Drive storage for coursework.",
    alternatives: ["myrutgers-portal", "rutgers-netid-management"],
  },
  {
    id: "r-degree-nav",
    slug: "degree-navigator",
    name: "Degree Navigator",
    description: "Track your degree progress and see exactly what's left to graduate.",
    url: "https://dn.rutgers.edu",
    category: "Official Rutgers Links",
    type: "official",
    platforms: ["Web"],
    tags: ["degree audit", "graduation", "requirements", "advising", "progress"],
    official: true,
    verified: true,
    lastChecked: "2026-05-27",
    createdAt: "2025-03-30",
    creator: "Rutgers Office of the Registrar",
    whyUseful: "Run a degree audit so you never miss a graduation requirement.",
    alternatives: ["canvas-rutgers", "schedule-of-classes", "myrutgers-portal"],
  },
];

// ───────────────────────────────── Query helpers ───────────────────────────
// These are the only functions components import. Swapping in Supabase later
// means reimplementing just these (as async), not touching the UI.

export function getAllResources(): Resource[] {
  return RESOURCES;
}

export function getResourceBySlug(slug: string): Resource | undefined {
  return RESOURCES.find((r) => r.slug === slug);
}

export function getFeaturedResources(): Resource[] {
  return RESOURCES.filter((r) => r.featured);
}

/** Newest first, limited (powers the "Recently added" section). */
export function getRecentlyAdded(limit = 6): Resource[] {
  return [...RESOURCES]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, limit);
}

export function getResourcesByCategory(category: CategoryName): Resource[] {
  return RESOURCES.filter((r) => r.category === category);
}

/** Resolve a resource's `alternatives` slugs into full Resource objects. */
export function getAlternativesFor(resource: Resource): Resource[] {
  if (!resource.alternatives) return [];
  return resource.alternatives
    .map((slug) => getResourceBySlug(slug))
    .filter((r): r is Resource => Boolean(r));
}

/** Count of resources per category, for badges on the home page. */
export function getCategoryCounts(): Record<string, number> {
  return RESOURCES.reduce<Record<string, number>>((acc, r) => {
    acc[r.category] = (acc[r.category] ?? 0) + 1;
    return acc;
  }, {});
}

export interface ResourceFilters {
  query?: string;
  category?: CategoryName | "all";
  type?: ResourceType | "all";
  status?: StatusFilter;
}

/**
 * The single filtering routine used by the Browse page. Pure + synchronous so
 * it's trivial to run client-side as the user types.
 */
export function filterResources(
  resources: Resource[],
  { query = "", category = "all", type = "all", status = "all" }: ResourceFilters
): Resource[] {
  const q = query.trim().toLowerCase();

  return resources.filter((r) => {
    if (category !== "all" && r.category !== category) return false;
    if (type !== "all" && r.type !== type) return false;
    if (status === "official" && !r.official) return false;
    if (status === "community" && r.official) return false;
    if (status === "verified" && !r.verified) return false;

    if (q) {
      const haystack = [
        r.name,
        r.description,
        r.category,
        r.creator ?? "",
        ...r.tags,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}
