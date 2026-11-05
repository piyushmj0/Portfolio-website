export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  metrics: ProjectMetric[];
  technicalDetail: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  diagramType: 'pipeline' | 'medallion' | 'radar';
}

export const projectsData: ProjectItem[] = [
  {
    id: "prepmind",
    index: "01 / 03",
    title: "PrepMind: AI-Powered Interview Strategist",
    tagline: "AI interview analysis platform with async evaluation & low-latency parsing",
    description: "Built an intelligent interview preparation system that generates actionable feedback reports from candidate resumes and interview responses.",
    metrics: [
      { value: "-35%", label: "AI report generation latency via Gemini Flash 2.0" },
      { value: "200+", label: "Concurrent users supported with Docker + AWS" },
      { value: "<200ms", label: "Query latency with optimized MongoDB indexing" }
    ],
    technicalDetail: "Architected stateless authentication utilizing JWT in HTTP-only secure cookies for XSS/CSRF hardening and resilience under burst traffic.",
    stack: ["React 19", "Node.js", "Express", "MongoDB", "Gemini Flash 2.0", "JWT", "AWS", "Docker"],
    liveUrl: "https://prepmind2001.netlify.app",
    githubUrl: "https://github.com/piyushmj0/prepmind",
    diagramType: "pipeline"
  },
  {
    id: "edw",
    index: "02 / 03",
    title: "Enterprise Data Warehouse (EDW)",
    tagline: "Medallion Architecture (Bronze/Silver/Gold) in SQL Server 2022",
    description: "Designed a centralized data warehouse consolidating siloed CRM and ERP enterprise data into a validated, dimensional single source of truth.",
    metrics: [
      { value: "3", label: "Medallion pipeline layers (Bronze → Silver → Gold)" },
      { value: "100%", label: "Data consistency in Silver layer (standardized formats & null checks)" },
      { value: "Star Schema", label: "Surrogate keys & Type 1 SCD dimension models" }
    ],
    technicalDetail: "Implemented granular TRY...CATCH error isolation routines and automated audit logging tables to guarantee enterprise pipeline health and observability.",
    stack: ["SQL Server 2022", "SSMS", "T-SQL"],
    liveUrl: "https://github.com/piyushmj0/Data-ware-House",
    githubUrl: "https://github.com/piyushmj0/Data-ware-House",
    diagramType: "medallion"
  },
  {
    id: "paryatak-suraksha",
    index: "03 / 03",
    title: "Paryatak Suraksha: Tourist Safety Platform",
    tagline: "CodeSlayer2k25 National Hackathon — Top 60 Teams Pan-India",
    description: "Rapid emergency reporting frontend paired with a low-latency geo-tracking backend, AI threat analysis, and an immutable audit ledger.",
    metrics: [
      { value: "Top 60", label: "National Finalist out of pan-India hackathon teams" },
      { value: "<1s", label: "Live geo-location beacon broadcast latency" },
      { value: "100%", label: "Tamper-proof safety audit trail on blockchain" }
    ],
    technicalDetail: "Crafted high-velocity emergency dispatch pathways and integrated live map telemetry with automated risk level categorization.",
    stack: ["ReactJS", "ExpressJS", "Node.js", "MongoDB"],
    liveUrl: "https://paryatak-suraksha07.netlify.app/",
    githubUrl: "https://github.com/piyushmj0/codeslayer",
    diagramType: "radar"
  }
];
