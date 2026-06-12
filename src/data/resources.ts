import type {
  CategoryName,
  Platform,
  Resource,
  ResourceType,
  SourceType,
  VerificationStatus,
} from "@/lib/types";

/**
 * Mock dataset (no backend yet).
 *
 * This is intentionally the single source of truth for resources. When Supabase
 * is added later, only the helper functions at the bottom of this file need to
 * change to async queries — the components consuming them stay the same.
 *
 * Classification model:
 *  - category    = the student problem it solves (never "official links")
 *  - sourceType  = who maintains it (Official / Affiliated / Community / Third-party)
 *  - verificationStatus + lastVerifiedAt = trust freshness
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
    sourceType: "Rutgers-affiliated",
    verificationStatus: "verified",
    resourceType: "app",
    platforms: ["iOS", "Android", "Web"],
    campus: "New Brunswick",
    tags: ["bus", "shuttle", "tracking", "dots", "commute"],
    creatorName: "Passio Technologies / Rutgers DOTS",
    trustNote:
      "Passio is a third-party transit platform; Rutgers DOTS has adopted it as the official campus bus tracker.",
    whyUseful: "Stops the guessing game of when the next bus actually shows up.",
    lastVerifiedAt: "2026-06-05",
    createdAt: "2025-08-21",
    featured: true,
    popular: true,
    alternatives: ["nj-transit-app", "rutgers-dots-parking"],
  },
  {
    id: "r-nj-transit",
    slug: "nj-transit-app",
    name: "NJ Transit Mobile App",
    description: "Buy train tickets and check NEC schedules to NYC, Newark, and beyond.",
    url: "https://www.njtransit.com/mobile-app",
    category: "Transportation",
    sourceType: "Third-party",
    verificationStatus: "verified",
    resourceType: "app",
    platforms: ["iOS", "Android"],
    campus: "All campuses",
    tags: ["train", "nyc", "northeast corridor", "tickets", "commute"],
    creatorName: "NJ Transit",
    trustNote:
      "New Jersey's public transit agency — not affiliated with Rutgers, but the New Brunswick station sits steps from College Ave.",
    whyUseful: "The fastest way from campus to NYC, Newark, and the rest of NJ.",
    lastVerifiedAt: "2026-05-30",
    createdAt: "2025-09-02",
    alternatives: ["passio-go-rutgers-buses"],
  },
  {
    id: "r-dots-parking",
    slug: "rutgers-dots-parking",
    name: "Rutgers DOTS — Parking & Permits",
    description: "Buy parking permits, view lot maps, and check daily parking rules.",
    url: "https://ipo.rutgers.edu/dots",
    category: "Transportation",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["parking", "permit", "lots", "dots", "car"],
    creatorName: "Rutgers DOTS",
    whyUseful: "Avoid a ticket — know exactly where and when you're allowed to park.",
    lastVerifiedAt: "2026-05-22",
    createdAt: "2025-07-14",
    alternatives: ["passio-go-rutgers-buses"],
  },

  // ───────────────────────────── Food & Dining ──────────────────────────────
  {
    id: "r-dining-menus",
    slug: "rutgers-dining-menus",
    name: "Rutgers Dining Menus",
    description: "Daily dining hall menus, hours, and nutrition for all four campuses.",
    longDescription:
      "Check what's cooking at Brower Commons, Livingston, Busch, and Neilson dining halls before you swipe in. Includes allergen and nutrition info, hours of operation, and special meal events.",
    url: "https://food.rutgers.edu",
    category: "Food & Dining",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["dining hall", "menu", "meal swipe", "brower", "livingston"],
    creatorName: "Rutgers Dining Services",
    whyUseful: "Decide which dining hall is worth the walk before you leave.",
    lastVerifiedAt: "2026-06-02",
    createdAt: "2025-08-30",
    popular: true,
    alternatives: ["best-cheap-eats-near-rutgers", "rutgers-food-pantry"],
  },
  {
    id: "r-cheap-eats",
    slug: "best-cheap-eats-near-rutgers",
    name: "Best Cheap Eats Near Rutgers",
    description: "A student-made guide to the best budget food around New Brunswick.",
    url: "https://www.reddit.com/r/rutgers/wiki/food",
    category: "Food & Dining",
    sourceType: "Community-made",
    verificationStatus: "unverified",
    resourceType: "guide",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["budget", "grease trucks", "easton ave", "restaurants", "student guide"],
    creatorName: "r/rutgers community",
    trustNote:
      "A crowd-sourced wiki maintained by students on Reddit — listings can go stale, so double-check hours before you go.",
    whyUseful: "Crowd-sourced picks for eating well on a student budget.",
    createdAt: "2026-06-01",
    alternatives: ["rutgers-dining-menus", "reddit-r-rutgers"],
  },
  {
    id: "r-food-pantry",
    slug: "rutgers-food-pantry",
    name: "Rutgers Student Food Pantry",
    description: "Free groceries and essentials for any student facing food insecurity.",
    url: "https://ruoffcampus.rutgers.edu/food",
    category: "Food & Dining",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["food pantry", "free", "support", "groceries", "basic needs"],
    creatorName: "Rutgers Off-Campus Living & Community Partnerships",
    perkType: "Campus Freebie",
    eligibility: "Rutgers students",
    redemptionMethod: "Show student ID",
    whyUseful: "No-questions-asked support when money's tight — every student qualifies.",
    lastVerifiedAt: "2026-05-28",
    createdAt: "2026-05-20",
    alternatives: ["rutgers-dining-menus"],
  },

  // ─────────────────────────────── Academics ────────────────────────────────
  {
    id: "r-canvas",
    slug: "canvas-rutgers",
    name: "Canvas @ Rutgers",
    description: "The official LMS for assignments, grades, lectures, and course content.",
    longDescription:
      "Canvas is where your courses live — submit assignments, watch recorded lectures, take quizzes, message instructors, and track your grades. Log in with your NetID. Mobile apps are available for both iOS and Android.",
    url: "https://canvas.rutgers.edu",
    category: "Academics",
    sourceType: "Rutgers-affiliated",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web", "iOS", "Android"],
    campus: "All campuses",
    tags: ["lms", "canvas", "grades", "assignments", "lectures"],
    creatorName: "Instructure / Rutgers Teaching & Learning",
    trustNote:
      "Canvas is built by Instructure and licensed by Rutgers as the university's official learning management system.",
    whyUseful: "The hub for nearly every class — you'll check it daily.",
    lastVerifiedAt: "2026-06-08",
    createdAt: "2025-01-12",
    featured: true,
    popular: true,
    alternatives: ["schedule-of-classes", "degree-navigator", "sakai-rutgers"],
  },
  {
    id: "r-degree-nav",
    slug: "degree-navigator",
    name: "Degree Navigator",
    description: "Track your degree progress and see exactly what's left to graduate.",
    url: "https://dn.rutgers.edu",
    category: "Academics",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["degree audit", "graduation", "requirements", "advising", "progress"],
    creatorName: "Rutgers Office of the Registrar",
    whyUseful: "Run a degree audit so you never miss a graduation requirement.",
    lastVerifiedAt: "2026-05-27",
    createdAt: "2025-03-30",
    alternatives: ["canvas-rutgers", "schedule-of-classes", "myrutgers-portal"],
  },
  {
    id: "r-sakai",
    slug: "sakai-rutgers",
    name: "Sakai @ Rutgers (retired)",
    description: "Rutgers' former LMS — retired. All courses now live on Canvas.",
    longDescription:
      "Sakai served as Rutgers' learning management system for over a decade before the university completed its migration to Canvas. The platform has been retired; old course sites are no longer accessible to students.",
    url: "https://sakai.rutgers.edu",
    category: "Academics",
    sourceType: "Official Rutgers",
    verificationStatus: "deprecated",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["lms", "sakai", "legacy", "retired"],
    creatorName: "Rutgers Teaching & Learning",
    trustNote:
      "Retired after the university-wide migration to Canvas. Kept here so old bookmarks and guides point you to the replacement.",
    lastVerifiedAt: "2026-05-15",
    createdAt: "2025-02-01",
    alternatives: ["canvas-rutgers"],
  },

  // ────────────────────────── Registration & Courses ────────────────────────
  {
    id: "r-soc",
    slug: "schedule-of-classes",
    name: "Schedule of Classes & Planner",
    description: "Search course sections, check open seats, and build your semester schedule.",
    longDescription:
      "Browse every section offered each term with real-time seat counts, meeting times, locations, and the instructor. Use the Schedule Planner to generate conflict-free timetables before your registration window opens.",
    url: "https://classes.rutgers.edu",
    category: "Registration & Courses",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["registration", "courses", "schedule planner", "seats", "webreg"],
    creatorName: "Rutgers Office of the Registrar",
    whyUseful: "Plan a clean schedule and pounce the second a seat opens up.",
    lastVerifiedAt: "2026-06-06",
    createdAt: "2025-03-18",
    featured: true,
    popular: true,
    alternatives: ["canvas-rutgers", "course-sniper-bot", "csp-seat-checker-extension"],
  },
  {
    id: "r-rmp",
    slug: "ratemyprofessors-rutgers",
    name: "RateMyProfessors — Rutgers",
    description: "Student reviews and ratings to help you pick the right professor.",
    url: "https://www.ratemyprofessors.com/school/825",
    category: "Registration & Courses",
    sourceType: "Third-party",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["professors", "reviews", "ratings", "registration", "courses"],
    creatorName: "RateMyProfessors",
    trustNote:
      "An independent review site — ratings are student-submitted opinions, not Rutgers data.",
    whyUseful: "Two sections, same class — this tells you which professor to take.",
    lastVerifiedAt: "2026-05-25",
    createdAt: "2025-04-09",
    popular: true,
    alternatives: ["schedule-of-classes", "canvas-rutgers"],
  },
  {
    id: "r-course-sniper",
    slug: "course-sniper-bot",
    name: "Course Sniper Bot",
    description: "A Discord bot that pings you the moment a closed section opens up.",
    url: "https://github.com/rutgers/sniper",
    category: "Registration & Courses",
    sourceType: "Community-made",
    verificationStatus: "unverified",
    resourceType: "bot",
    platforms: ["Discord"],
    campus: "All campuses",
    tags: ["registration", "seats", "discord", "notifications", "snipe"],
    creatorName: "Rutgers student devs",
    trustNote:
      "An independent student project, not endorsed by Rutgers. Review the code and the permissions it asks for before use.",
    whyUseful: "Stop refreshing WebReg — get a DM the instant a seat frees up.",
    createdAt: "2026-06-08",
    alternatives: ["schedule-of-classes", "csp-seat-checker-extension"],
  },
  {
    id: "r-seat-checker",
    slug: "csp-seat-checker-extension",
    name: "CSP Seat Checker (Browser Extension)",
    description: "A Chrome extension that highlights open seats right in the Schedule of Classes.",
    url: "https://chrome.google.com/webstore/detail/rutgers-seat-checker",
    category: "Registration & Courses",
    sourceType: "Community-made",
    verificationStatus: "unverified",
    resourceType: "extension",
    platforms: ["Chrome"],
    campus: "All campuses",
    tags: ["chrome extension", "seats", "registration", "courses", "productivity"],
    creatorName: "Rutgers student devs",
    trustNote:
      "Browser extensions can read page content. Built by students, not Rutgers — check what it requests before installing.",
    whyUseful: "See open vs. closed sections at a glance without extra clicks.",
    createdAt: "2026-06-05",
    alternatives: ["schedule-of-classes", "course-sniper-bot"],
  },

  // ──────────────────────────────── Housing ─────────────────────────────────
  {
    id: "r-offcampus",
    slug: "rutgers-off-campus-housing",
    name: "Rutgers Off-Campus Living",
    description: "Verified apartment listings, roommate finder, and lease guidance.",
    url: "https://ruoffcampus.rutgers.edu",
    category: "Housing",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["apartments", "lease", "roommates", "new brunswick", "rent"],
    creatorName: "Rutgers Off-Campus Living & Community Partnerships",
    whyUseful: "Landlord listings and lease tips vetted for students, not Craigslist roulette.",
    lastVerifiedAt: "2026-05-29",
    createdAt: "2025-10-03",
    alternatives: ["rutgers-residence-life"],
  },
  {
    id: "r-reslife",
    slug: "rutgers-residence-life",
    name: "Rutgers Residence Life",
    description: "Apply for on-campus housing, pick a room, and manage your assignment.",
    url: "https://reslife.rutgers.edu",
    category: "Housing",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["dorms", "housing", "room selection", "on-campus", "ra"],
    creatorName: "Rutgers Residence Life",
    whyUseful: "Everything for dorm applications and room selection in one portal.",
    lastVerifiedAt: "2026-05-27",
    createdAt: "2025-09-19",
    alternatives: ["rutgers-off-campus-housing"],
  },

  // ──────────────────────────────── Career ──────────────────────────────────
  {
    id: "r-handshake",
    slug: "handshake-rutgers",
    name: "Handshake @ Rutgers",
    description: "The official portal for jobs, internships, and career fairs.",
    longDescription:
      "Handshake is where employers post roles specifically for Rutgers students and alumni. Apply to internships and jobs, register for career fairs and on-campus interviews, and book appointments with career advisors.",
    url: "https://rutgers.joinhandshake.com",
    category: "Career",
    sourceType: "Rutgers-affiliated",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web", "iOS", "Android"],
    campus: "All campuses",
    tags: ["jobs", "internships", "career fair", "recruiting", "handshake"],
    creatorName: "Handshake / Rutgers Career Services",
    trustNote:
      "Handshake is a third-party career platform; Rutgers Career Services runs the university's official instance.",
    whyUseful: "Employers post here *because* they want to hire Rutgers students.",
    lastVerifiedAt: "2026-06-04",
    createdAt: "2025-02-26",
    featured: true,
    popular: true,
    alternatives: ["rutgers-career-services"],
  },
  {
    id: "r-career-services",
    slug: "rutgers-career-services",
    name: "Rutgers Career Services",
    description: "Résumé reviews, advising appointments, and career prep workshops.",
    url: "https://careers.rutgers.edu",
    category: "Career",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["resume", "advising", "interview prep", "workshops", "career"],
    creatorName: "Rutgers University Career Services",
    whyUseful: "Free résumé reviews and mock interviews you've already paid for in tuition.",
    lastVerifiedAt: "2026-05-24",
    createdAt: "2025-05-11",
    alternatives: ["handshake-rutgers"],
  },

  // ────────────────────────────── Campus Life ───────────────────────────────
  {
    id: "r-getinvolved",
    slug: "rutgers-getinvolved",
    name: "getINVOLVED",
    description: "Discover 800+ student organizations and campus events to join.",
    url: "https://rutgers.campuslabs.com/engage",
    category: "Campus Life",
    sourceType: "Rutgers-affiliated",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["clubs", "organizations", "events", "involvement", "community"],
    creatorName: "Campus Labs / Rutgers Student Affairs",
    trustNote:
      "Runs on the Campus Labs Engage platform, licensed and operated by Rutgers Student Affairs.",
    whyUseful: "The fastest way to find your people among 800+ clubs.",
    lastVerifiedAt: "2026-05-31",
    createdAt: "2025-08-08",
    alternatives: ["reddit-r-rutgers", "daily-targum"],
  },
  {
    id: "r-reddit",
    slug: "reddit-r-rutgers",
    name: "r/rutgers",
    description: "The unofficial student subreddit for advice, memes, and real talk.",
    url: "https://www.reddit.com/r/rutgers",
    category: "Campus Life",
    sourceType: "Community-made",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["reddit", "community", "advice", "memes", "discussion"],
    creatorName: "r/rutgers community",
    trustNote:
      "An unofficial community run by student moderators on Reddit — great for real answers, but nothing here is official guidance.",
    whyUseful: "Honest student answers to questions the official sites won't touch.",
    lastVerifiedAt: "2026-06-03",
    createdAt: "2025-06-15",
    alternatives: ["daily-targum", "rutgers-getinvolved"],
  },
  {
    id: "r-targum",
    slug: "daily-targum",
    name: "The Daily Targum",
    description: "Rutgers' independent student newspaper — campus news and sports.",
    url: "https://dailytargum.com",
    category: "Campus Life",
    sourceType: "Community-made",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["news", "sports", "student journalism", "campus", "targum"],
    creatorName: "The Daily Targum",
    trustNote:
      "Editorially independent and student-run — one of the oldest college papers in the country.",
    whyUseful: "Student-run reporting on what's actually happening on campus.",
    lastVerifiedAt: "2026-05-28",
    createdAt: "2026-05-28",
    alternatives: ["reddit-r-rutgers", "rutgers-getinvolved"],
  },

  // ───────────────────────────── Money & Billing ────────────────────────────
  {
    id: "r-term-bill",
    slug: "rutgers-term-bill",
    name: "Student Accounts & Term Bill",
    description: "View your term bill, make payments, and set up payment plans.",
    url: "https://studentabc.rutgers.edu",
    category: "Money & Billing",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["term bill", "tuition", "payments", "student account", "billing"],
    creatorName: "Rutgers Student Accounting",
    whyUseful: "Pay on time and avoid the dreaded registration hold.",
    lastVerifiedAt: "2026-05-26",
    createdAt: "2025-07-30",
    alternatives: ["rutgers-financial-aid"],
  },
  {
    id: "r-finaid",
    slug: "rutgers-financial-aid",
    name: "Rutgers Financial Aid",
    description: "Track your aid status, accept awards, and find scholarships.",
    url: "https://financialaid.rutgers.edu",
    category: "Money & Billing",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["financial aid", "fafsa", "scholarships", "loans", "grants"],
    creatorName: "Rutgers Office of Financial Aid",
    whyUseful: "Know exactly what aid you have and what you still need to submit.",
    lastVerifiedAt: "2026-05-23",
    createdAt: "2025-04-22",
    alternatives: ["rutgers-term-bill"],
  },

  // ───────────────────────────── Safety & Health ────────────────────────────
  {
    id: "r-guardian",
    slug: "rupd-guardian-app",
    name: "Rutgers Guardian Safety App",
    description: "Safety timer, emergency call, and tip line straight to RUPD.",
    longDescription:
      "Set a safety timer when walking home and have your chosen contacts (or RUPD) alerted if it expires. Call or text the Rutgers Police directly, submit anonymous tips, and share your location during an emergency.",
    url: "https://publicsafety.rutgers.edu/guardian",
    category: "Safety & Health",
    sourceType: "Rutgers-affiliated",
    verificationStatus: "verified",
    resourceType: "app",
    platforms: ["iOS", "Android"],
    campus: "All campuses",
    tags: ["safety", "emergency", "rupd", "police", "guardian"],
    creatorName: "Rave Mobile Safety / Rutgers Public Safety",
    trustNote:
      "Built on the Rave Guardian platform and operated with Rutgers Public Safety — alerts go to real RUPD dispatchers.",
    whyUseful: "A one-tap lifeline and safety timer for late nights on campus.",
    lastVerifiedAt: "2026-06-07",
    createdAt: "2025-09-05",
    featured: true,
    alternatives: ["rutgers-student-health", "rutgers-caps-counseling"],
  },
  {
    id: "r-student-health",
    slug: "rutgers-student-health",
    name: "Rutgers Student Health",
    description: "Book medical appointments, immunizations, and health services.",
    url: "https://health.rutgers.edu",
    category: "Safety & Health",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["health", "doctor", "appointments", "immunization", "clinic"],
    creatorName: "Rutgers Student Health",
    whyUseful: "On-campus care without leaving for an off-campus clinic.",
    lastVerifiedAt: "2026-05-21",
    createdAt: "2025-08-14",
    alternatives: ["rutgers-caps-counseling", "rupd-guardian-app"],
  },
  {
    id: "r-caps",
    slug: "rutgers-caps-counseling",
    name: "CAPS — Counseling & Mental Health",
    description: "Free, confidential counseling and 24/7 mental health support.",
    url: "https://health.rutgers.edu/medical-counseling-services/counseling",
    category: "Safety & Health",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "New Brunswick",
    tags: ["mental health", "counseling", "therapy", "wellness", "support"],
    creatorName: "Rutgers CAPS",
    whyUseful: "Confidential support that's already included in your student fees.",
    lastVerifiedAt: "2026-05-20",
    createdAt: "2025-10-17",
    alternatives: ["rutgers-student-health"],
  },

  // ────────────────────────────── Tech & NetID ──────────────────────────────
  {
    id: "r-myrutgers",
    slug: "myrutgers-portal",
    name: "myRutgers Portal",
    description: "Your personalized dashboard linking every Rutgers service in one place.",
    longDescription:
      "myRutgers is the single front door to your university life: registration, grades, term bill, email, Canvas, and dozens of other services surface as customizable widgets on one dashboard. If you only bookmark one Rutgers link, make it this one.",
    url: "https://my.rutgers.edu",
    category: "Tech & NetID",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "portal",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["portal", "dashboard", "myrutgers", "services", "login"],
    creatorName: "Rutgers OIT",
    whyUseful: "One dashboard that ties together every other service on this list.",
    lastVerifiedAt: "2026-06-09",
    createdAt: "2025-01-05",
    featured: true,
    popular: true,
    alternatives: ["scarletapps-google", "degree-navigator", "rutgers-netid-management"],
  },
  {
    id: "r-netid",
    slug: "rutgers-netid-management",
    name: "NetID Account Management",
    description: "Create, recover, and manage your Rutgers NetID and password.",
    url: "https://netid.rutgers.edu",
    category: "Tech & NetID",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["netid", "password", "account", "login", "duo"],
    creatorName: "Rutgers OIT",
    whyUseful: "Your NetID unlocks everything — fix login problems here first.",
    lastVerifiedAt: "2026-06-01",
    createdAt: "2025-07-01",
    alternatives: ["scarletapps-google", "eduroam-wifi-setup"],
  },
  {
    id: "r-scarletapps",
    slug: "scarletapps-google",
    name: "ScarletApps (Google Workspace)",
    description: "Your Rutgers Gmail, Drive, Calendar, and Docs powered by Google.",
    url: "https://scarletapps.rutgers.edu",
    category: "Tech & NetID",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "portal",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["email", "gmail", "google drive", "calendar", "scarletmail"],
    creatorName: "Rutgers OIT",
    trustNote:
      "Powered by Google Workspace under a Rutgers OIT agreement — log in with your NetID, not a personal Google account.",
    whyUseful: "Official Rutgers email and Drive storage for coursework.",
    lastVerifiedAt: "2026-05-30",
    createdAt: "2025-06-28",
    alternatives: ["myrutgers-portal", "rutgers-netid-management"],
  },
  {
    id: "r-eduroam",
    slug: "eduroam-wifi-setup",
    name: "eduroam WiFi Setup Guide",
    description: "Step-by-step setup for the secure campus WiFi on any device.",
    url: "https://oit.rutgers.edu/eduroam",
    category: "Tech & NetID",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "guide",
    platforms: ["Web", "Other"],
    campus: "All campuses",
    tags: ["wifi", "eduroam", "internet", "oit", "setup"],
    creatorName: "Rutgers OIT",
    whyUseful: "Connect once to eduroam and your device auto-joins across campus.",
    lastVerifiedAt: "2026-05-19",
    createdAt: "2026-05-15",
    alternatives: ["rutgers-netid-management"],
  },

  // ───────────────────────────── Student Perks ──────────────────────────────
  // Benefits, not billing: free access, discounts, licenses, and freebies.
  // sourceType matters here — only Rutgers-run portals are "Official Rutgers".
  {
    id: "r-software-portal",
    slug: "rutgers-software-portal",
    name: "Rutgers Software Portal",
    description: "Free software downloads for students — Microsoft 365, MATLAB, SPSS, and more.",
    longDescription:
      "The university software catalog where active students download licensed software at no extra cost: Microsoft 365, MATLAB, SPSS, antivirus tools, and dozens of other titles your student fees already cover. Sign in with your NetID to see what you qualify for.",
    url: "https://software.rutgers.edu",
    category: "Student Perks",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "portal",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["free software", "downloads", "microsoft", "matlab", "license"],
    creatorName: "Rutgers OIT",
    perkType: "Software License",
    eligibility: "Rutgers NetID",
    redemptionMethod: "Login with NetID",
    whyUseful: "Hundreds of dollars of licensed software you already paid for in fees.",
    lastVerifiedAt: "2026-06-03",
    createdAt: "2026-03-12",
    popular: true,
    alternatives: ["microsoft-365-rutgers", "rutgers-libraries-access"],
  },
  {
    id: "r-microsoft-365",
    slug: "microsoft-365-rutgers",
    name: "Microsoft 365 for Rutgers Students",
    description: "Word, Excel, PowerPoint, and Teams — free while you're enrolled.",
    url: "https://it.rutgers.edu/microsoft-365",
    category: "Student Perks",
    sourceType: "Rutgers-affiliated",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web", "iOS", "Android", "Other"],
    campus: "All campuses",
    tags: ["microsoft 365", "word", "excel", "office", "free"],
    creatorName: "Microsoft / Rutgers OIT",
    trustNote:
      "Microsoft 365 is licensed by Rutgers OIT for all active students — sign in with your NetID email, not a personal account.",
    perkType: "Included with Tuition",
    eligibility: "Rutgers NetID",
    redemptionMethod: "Login with NetID",
    whyUseful: "Skip the subscription — the full Office suite is included with enrollment.",
    lastVerifiedAt: "2026-05-29",
    createdAt: "2026-02-20",
    alternatives: ["rutgers-software-portal", "scarletapps-google"],
  },
  {
    id: "r-libraries",
    slug: "rutgers-libraries-access",
    name: "Rutgers Libraries Digital Access",
    description: "Free research databases, e-books, and news subscriptions like the NYT.",
    url: "https://www.libraries.rutgers.edu",
    category: "Student Perks",
    sourceType: "Official Rutgers",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["library", "databases", "nytimes", "research", "free"],
    creatorName: "Rutgers University Libraries",
    perkType: "Included with Tuition",
    eligibility: "Rutgers NetID",
    redemptionMethod: "Login with NetID",
    whyUseful: "Paywalled journals and news subscriptions, already unlocked by your NetID.",
    lastVerifiedAt: "2026-05-26",
    createdAt: "2026-01-15",
    alternatives: ["rutgers-software-portal"],
  },
  {
    id: "r-github-pack",
    slug: "github-student-developer-pack",
    name: "GitHub Student Developer Pack",
    description: "Free developer tools — GitHub Pro, Copilot, cloud credits, and dozens of discounts.",
    longDescription:
      "GitHub Education bundles free access to developer tools students would otherwise pay for: GitHub Pro and Copilot, cloud hosting credits, domain names, JetBrains licenses, and partner discounts. Verify your enrollment once and the whole pack unlocks.",
    url: "https://education.github.com/pack",
    category: "Student Perks",
    sourceType: "Third-party",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["developer", "github", "copilot", "free", "discount", "student pack"],
    creatorName: "GitHub Education",
    trustNote:
      "Run by GitHub Education, not Rutgers — verify with your school email or proof of enrollment.",
    perkType: "Free Access",
    eligibility: "All college students",
    redemptionMethod: "Verify student email",
    whyUseful: "One verification unlocks a stack of paid dev tools for free.",
    lastVerifiedAt: "2026-06-01",
    createdAt: "2026-04-18",
    popular: true,
    alternatives: ["jetbrains-student-license", "figma-education-plan"],
  },
  {
    id: "r-jetbrains",
    slug: "jetbrains-student-license",
    name: "JetBrains Free Educational Licenses",
    description: "Free IntelliJ, PyCharm, WebStorm, and every JetBrains IDE while you study.",
    url: "https://www.jetbrains.com/community/education/",
    category: "Student Perks",
    sourceType: "Third-party",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web", "Other"],
    campus: "All campuses",
    tags: ["ide", "intellij", "pycharm", "free", "software", "license"],
    creatorName: "JetBrains",
    trustNote:
      "Offered directly by JetBrains to students worldwide — renew the license each year you're enrolled.",
    perkType: "Software License",
    eligibility: ".edu email",
    redemptionMethod: "Verify student email",
    whyUseful: "Professional IDEs that normally cost ~$700/year, free with a student email.",
    lastVerifiedAt: "2026-05-22",
    createdAt: "2026-04-02",
    alternatives: ["github-student-developer-pack", "rutgers-software-portal"],
  },
  {
    id: "r-figma-edu",
    slug: "figma-education-plan",
    name: "Figma Education Plan",
    description: "Figma's full Professional plan, free for verified students and educators.",
    url: "https://www.figma.com/education/",
    category: "Student Perks",
    sourceType: "Third-party",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web"],
    campus: "All campuses",
    tags: ["design", "figma", "free", "ui", "prototyping"],
    creatorName: "Figma",
    trustNote:
      "Offered directly by Figma to students — not connected to Rutgers accounts.",
    perkType: "Free Access",
    eligibility: ".edu email",
    redemptionMethod: "Verify student email",
    whyUseful: "Unlimited projects and team features for design coursework and clubs.",
    lastVerifiedAt: "2026-05-18",
    createdAt: "2026-03-25",
    alternatives: ["github-student-developer-pack", "notion-for-education"],
  },
  {
    id: "r-notion-edu",
    slug: "notion-for-education",
    name: "Notion for Education",
    description: "Notion's Plus plan free for students — notes, wikis, and project boards.",
    url: "https://www.notion.com/product/notion-for-education",
    category: "Student Perks",
    sourceType: "Third-party",
    verificationStatus: "verified",
    resourceType: "website",
    platforms: ["Web", "iOS", "Android"],
    campus: "All campuses",
    tags: ["notes", "productivity", "notion", "free", "organization"],
    creatorName: "Notion",
    trustNote:
      "Offered directly by Notion to students with a school email — independent of Rutgers.",
    perkType: "Free Access",
    eligibility: ".edu email",
    redemptionMethod: "Verify student email",
    whyUseful: "A serious note-taking and planning setup without the subscription fee.",
    lastVerifiedAt: "2026-05-12",
    createdAt: "2026-03-08",
    alternatives: ["figma-education-plan", "github-student-developer-pack"],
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

/** Student Perks, Rutgers-run benefits first (data order), optionally limited. */
export function getPerkResources(limit?: number): Resource[] {
  const perks = RESOURCES.filter((r) => r.category === "Student Perks");
  return typeof limit === "number" ? perks.slice(0, limit) : perks;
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
  source?: SourceType | "all";
  type?: ResourceType | "all";
  platform?: Platform | "all";
  verification?: VerificationStatus | "all";
}

/**
 * The single filtering routine used by the Browse page. Pure + synchronous so
 * it's trivial to run client-side as the user types.
 */
export function filterResources(
  resources: Resource[],
  {
    query = "",
    category = "all",
    source = "all",
    type = "all",
    platform = "all",
    verification = "all",
  }: ResourceFilters
): Resource[] {
  const q = query.trim().toLowerCase();

  return resources.filter((r) => {
    if (category !== "all" && r.category !== category) return false;
    if (source !== "all" && r.sourceType !== source) return false;
    if (type !== "all" && r.resourceType !== type) return false;
    if (platform !== "all" && !r.platforms.includes(platform)) return false;
    if (verification !== "all" && r.verificationStatus !== verification)
      return false;

    if (q) {
      const haystack = [
        r.name,
        r.description,
        r.category,
        r.sourceType,
        r.creatorName ?? "",
        ...r.tags,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}
