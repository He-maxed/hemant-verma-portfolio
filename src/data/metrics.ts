export type RepoMetric = {
  name: string;
  slug: string;
  commits: number;
  files: number;
  codeBytes: number;
  primaryLanguage: string;
  languages: { name: string; bytes: number; color: string }[];
  tests?: { label: string; value: number; note: string };
  releases?: number;
};

const C = {
  Python: "#7aa2f7",
  Kotlin: "#b48ead",
  TypeScript: "#5eead4",
  HTML: "#d08770",
  JavaScript: "#ebcb8b",
  Dockerfile: "#88c0d0",
  CSS: "#a3be8c",
};

export const repoMetrics: RepoMetric[] = [
  {
    name: "AI-Job-Search-auto-Apply",
    slug: "job-agent",
    commits: 21,
    files: 96,
    codeBytes: 478284,
    primaryLanguage: "Python",
    languages: [{ name: "Python", bytes: 478284, color: C.Python }],
    tests: { label: "Pytest cases (collected)", value: 472, note: "Collected via pytest --collect-only from 22 test modules in the public repository workspace (local verification)." },
  },
  {
    name: "TaskFlow-AI",
    slug: "taskflow-ai",
    commits: 9,
    files: 158,
    codeBytes: 139668,
    primaryLanguage: "Python",
    languages: [
      { name: "Python", bytes: 92723, color: C.Python },
      { name: "HTML", bytes: 26972, color: C.HTML },
      { name: "TypeScript", bytes: 7789, color: C.TypeScript },
      { name: "JavaScript", bytes: 5506, color: C.JavaScript },
      { name: "Kotlin", bytes: 4548, color: C.Kotlin },
      { name: "Dockerfile", bytes: 1503, color: C.Dockerfile },
      { name: "CSS", bytes: 627, color: C.CSS },
    ],
    tests: { label: "Automated tests (repo QA)", value: 16, note: "16 passing tests reported in docs/TESTING.md (pytest + Ruff clean in the repo QA run)." },
    releases: 5,
  },
  {
    name: "Polar-APP",
    slug: "polar-app",
    commits: 7,
    files: 106,
    codeBytes: 374237,
    primaryLanguage: "Kotlin",
    languages: [{ name: "Kotlin", bytes: 374237, color: C.Kotlin }],
    releases: 10,
  },
  {
    name: "Polar-Open-Source-App",
    slug: "polar-open-source-app",
    commits: 15,
    files: 58,
    codeBytes: 68487,
    primaryLanguage: "Kotlin",
    languages: [
      { name: "Kotlin", bytes: 64409, color: C.Kotlin },
      { name: "HTML", bytes: 4078, color: C.HTML },
    ],
    releases: 14,
  },
  {
    name: "PolarECG-APP",
    slug: "polarecg-app",
    commits: 1,
    files: 45,
    codeBytes: 51432,
    primaryLanguage: "Kotlin",
    languages: [{ name: "Kotlin", bytes: 51432, color: C.Kotlin }],
  },
  {
    name: "laughing-carnival",
    slug: "laughing-carnival",
    commits: 5,
    files: 78,
    codeBytes: 138584,
    primaryLanguage: "Kotlin",
    languages: [{ name: "Kotlin", bytes: 138584, color: C.Kotlin }],
  },
  {
    name: "KAIBOT",
    slug: "kaibot",
    commits: 3,
    files: 43,
    codeBytes: 95550,
    primaryLanguage: "Python",
    languages: [{ name: "Python", bytes: 95550, color: C.Python }],
  },
];

export const portfolioTotals = {
  reposShown: repoMetrics.length,
  totalFiles: repoMetrics.reduce((a, r) => a + r.files, 0),
  totalCommits: repoMetrics.reduce((a, r) => a + r.commits, 0),
  totalCodeBytes: repoMetrics.reduce((a, r) => a + r.codeBytes, 0),
  languages: ["Python", "Kotlin", "TypeScript", "JavaScript", "SQL", "HTML/CSS"],
};

export const scoreWeights = [
  { name: "Role fit", weight: 30, color: "#8aa4ff", note: "Role family + target-role alignment" },
  { name: "Technical skill fit", weight: 25, color: "#7dd3c7", note: "Profile-gated canonical skills" },
  { name: "Domain evidence", weight: 15, color: "#d4a574", note: "Evidence matched from profile only" },
  { name: "Requirement fit", weight: 15, color: "#c4a7e7", note: "Seniority/salary/type/authorization" },
  { name: "Location fit", weight: 15, color: "#a3be8c", note: "Work mode + geographic eligibility" },
];
