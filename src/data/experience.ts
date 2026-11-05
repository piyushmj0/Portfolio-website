export interface ExperienceMetric {
  stat: string;
  impact: string;
  context: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  overview: string;
  metrics: ExperienceMetric[];
  stack: string[];
}

export const experiencesData: ExperienceItem[] = [
  {
    role: "Frontend Intern",
    company: "Codtech IT Solutions",
    location: "Hyderabad, India",
    period: "Jun 2025 – Jul 2025",
    overview: "Spearheaded modular UI engineering and client-side performance tuning across high-traffic customer portals.",
    metrics: [
      {
        stat: "15+",
        impact: "-20% UI Redundancy",
        context: "Engineered reusable, composable React components that expedited sprint delivery."
      },
      {
        stat: "+25%",
        impact: "-1.2s Page Load",
        context: "Lighthouse optimization boosting mobile and desktop performance benchmarks."
      },
      {
        stat: "10+",
        impact: "-30% Sync Latency",
        context: "Stateful interfaces coupled with optimized REST APIs and streamlined SQL queries."
      },
      {
        stat: "4 Sprints",
        impact: "20+ Pull Requests",
        context: "Active participation in agile ceremonies, code reviews, and Git conflict resolutions."
      }
    ],
    stack: ["React", "JavaScript", "REST APIs", "SQL", "Git", "Lighthouse"]
  }
];

