import type { Experience } from "./types";

// Most recent first.
export const experience: Experience[] = [
  {
    company: "Applaudo",
    role: "Technology Intern",
    team: "AI Implementation Program",
    start: "May 2026",
    end: "Jul 2026",
    bullets: [
      "Drove adoption of Spec-Driven Development (SDD) across client teams, cutting spec-related defects by 62% over 13 weeks.",
      "Designed and delivered AI-usage training to 400 employees, technical and non-technical, via 3 Zoho training modules.",
      "Built and maintained a weekly executive dashboard in JavaScript and a CEO briefing for 13 weeks, tracking AI adoption across 3 client projects (airline, retail, medical).",
      "Led company-wide AI implementation documentation across QA, Data, Design and DevOps, producing 4 playbooks.",
      "Conducted root-cause defect analysis on production sprint data using Jira and Pandas, identifying 2 recurrent defect patterns.",
    ],
    tags: ["Spec-Driven Development", "AI adoption", "JavaScript", "Pandas", "Jira"],
  },
  {
    company: "LinkBait Latam",
    role: "Software Engineering Intern",
    start: "Jun 2024",
    end: "Aug 2024",
    bullets: [
      "Built product-level sales trend tracking for a restaurant SaaS platform using SQL and Python, informing pricing and inventory decisions for 2 restaurants.",
    ],
    tags: ["SaaS", "SQL", "Python"],
  },
  {
    company: "Applaudo",
    role: "Software Development Intern",
    start: "Jun 2023",
    end: "Aug 2023",
    bullets: [
      "Built and deployed a Python-based inventory management solution using OpenCV and pyzbar, reducing manual workload by 60%.",
      "Enhanced the company ticketing system by improving ticket routing, speeding up issue resolution.",
    ],
    tags: ["Python", "OpenCV", "Automation"],
  },
];
