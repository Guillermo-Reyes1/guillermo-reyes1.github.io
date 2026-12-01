import type { Project } from "./types";

/**
 * To add a project, append one object to this array.
 * - `featured: true` gives it a detail page at /projects/<slug>/ and sorts it first.
 * - Links that start with "TODO_" are hidden until you replace them.
 * - `image` is optional; put files under /public/projects/.
 */
export const projects: Project[] = [
  {
    slug: "bottoms-up",
    title: "Bottoms Up!",
    year: "2026",
    summary:
      "Privacy-focused iOS app for group social outings, submitted to the App Store; ~42 beta testers with ~70% weekly retention.",
    description: [
      "Bottoms Up! is an iOS app for group social outings, with real-time group scoring and ephemeral photo storage, built in Swift and SwiftUI on Firebase. It has been submitted to the App Store (pending review).",
      "The architecture is privacy-focused: photos auto-expire and Firestore access policies limit who can read what. I mitigated the ethical risks of underage use and social pressure through age gating, no-penalty opt-outs and pacing rewards.",
      "I built it following Spec-Driven Development (SDD), starting from a 400+ line technical spec covering identity, the data model and safety-by-design requirements.",
    ],
    tags: ["Swift", "SwiftUI", "Firebase", "iOS", "SDD", "Privacy"],
    role: "Designer, spec author & developer",
    outcomes: [
      "Submitted to the App Store (pending review); ~42 beta testers with ~70% weekly retention.",
      "Built real-time group scoring and ephemeral photo storage.",
      "Privacy-focused architecture with auto-expiring photos and Firestore access policies.",
      "Age gating, no-penalty opt-outs and pacing rewards to mitigate underage use and social pressure.",
      "Authored a 400+ line SDD technical spec covering identity, data model and safety-by-design requirements.",
    ],
    links: {
      github: "TODO_GITHUB_LINK",
      caseStudy: "TODO_SPEC_LINK",
    },
    featured: true,
    status: "In progress",
  },
  {
    slug: "career-fair-contact-manager",
    title: "Career Fair Contact Manager",
    year: "2026",
    summary:
      "Open-source, cross-platform personal CRM: offline-first iOS app with real-time WebSocket sync to web.",
    description: [
      "An open-source personal CRM for tracking networking contacts from career fairs and events. The iOS app (Swift) is offline-first and syncs to a React web client in real time over WebSockets.",
      "I designed a RESTful, JWT-authenticated API and the data model for contacts, logs and follow-ups. I use it to manage 40+ contacts.",
    ],
    tags: ["Swift", "React", "iOS", "WebSockets", "REST API", "JWT", "Offline-first"],
    role: "Designer & developer",
    outcomes: [
      "Used to manage 40+ contacts.",
      "Offline-first iOS app with real-time WebSocket sync to web.",
      "RESTful, JWT-authenticated API and data model for contacts, logs and follow-ups.",
    ],
    links: {
      github: "TODO_GITHUB_LINK",
      caseStudy: "TODO_SPEC_LINK",
    },
    featured: true,
    status: "Shipped",
  },
  {
    slug: "medical-portal",
    title: "Medical Portal",
    year: "2024",
    summary:
      "Patient-records system sold to 3 doctors, saving each ~2 hours per workday.",
    description: [
      "From April to August 2024 I designed, developed and sold a medical portal to 3 doctors, saving each ~2 hours per workday.",
      "It digitizes patient records in MongoDB with HIPAA-aligned safeguards through encryption and access control, and automates prescription printing. I handled distribution to clinics via local install.",
    ],
    tags: ["Python", "MongoDB", "Healthcare", "Security", "Automation"],
    role: "Designer, developer & seller",
    outcomes: [
      "Sold to 3 doctors, saving each ~2 hours per workday.",
      "Digitized patient records in MongoDB with HIPAA-aligned safeguards (encryption and access control).",
      "Automated prescription printing; distributed to clinics via local install.",
    ],
    links: {
      github: "TODO_GITHUB_LINK",
    },
    featured: true,
    status: "Shipped",
  },
];

/** Featured first, then original order. */
export const sortedProjects = [...projects].sort(
  (a, b) => Number(b.featured) - Number(a.featured),
);

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
