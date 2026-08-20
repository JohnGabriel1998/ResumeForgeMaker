import type { Resume, ResumeContent, SectionKey } from "@/types/resume";
import { DEFAULT_PREFERENCES } from "@/lib/resume/defaults";

export type CheckStatus = "pass" | "warn" | "fail";

export interface AnalysisIssue {
  id: string;
  section: SectionKey | "review" | "job" | "japanese";
  title: string;
  detail: string;
  status: CheckStatus;
}

export interface ScoreCard {
  label: string;
  score: number;
  status: CheckStatus;
  note: string;
}

export interface KeywordReport {
  matched: string[];
  missing: string[];
}

export interface LanguageSuggestion {
  original: string;
  suggested: string;
  why: string;
}

export interface ExperienceQuality {
  id: string;
  company: string;
  scores: ScoreCard[];
  suggestion?: string;
}

export interface ResumeAnalysis {
  completion: number;
  checks: AnalysisIssue[];
  coach: ScoreCard[];
  summarySuggestion: string | null;
  experience: ExperienceQuality[];
  readiness: ScoreCard[];
  categories: ScoreCard[];
  keywords: KeywordReport;
  japaneseReview: ScoreCard[];
  japaneseOverall: number;
  languageSuggestions: LanguageSuggestion[];
  jobMatch: {
    overall: number;
    breakdown: ScoreCard[];
    matched: string[];
    gaps: string[];
    recommendations: string[];
  } | null;
  preflight: AnalysisIssue[];
}

const ACTION_VERBS = [
  "built", "developed", "implemented", "designed", "shipped", "reduced", "improved",
  "created", "led", "migrated", "optimized", "automated", "delivered", "launched",
  "maintained", "refactored", "integrated", "deployed", "tested", "documented",
];

const WEAK_PHRASES = ["worked on", "helped with", "responsible for", "did ", "made "];

export const SKILL_CATALOG: Record<string, string[]> = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "Python", "Django", "REST API"],
  Database: ["MongoDB", "MySQL", "PostgreSQL", "Supabase", "SQLite"],
  Tools: ["Git", "GitHub", "VS Code", "Vercel", "Docker", "GitHub Actions"],
};

const ROLE_KEYWORDS: Record<string, string[]> = {
  "Frontend Developer": ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Next.js", "accessibility", "UI"],
  "Backend Developer": ["Node.js", "API", "PostgreSQL", "database", "authentication", "Express"],
  "Full-Stack Developer": ["React", "TypeScript", "Node.js", "PostgreSQL", "API", "Next.js"],
  "Software Engineer": ["TypeScript", "Git", "testing", "architecture", "React", "Node.js"],
  "Web Developer": ["HTML", "CSS", "JavaScript", "React", "responsive"],
  "IT Engineer": ["network", "Windows", "support", "infrastructure", "Git"],
};

const TECH = [
  "react", "next.js", "nextjs", "typescript", "javascript", "html", "css", "tailwind",
  "node.js", "nodejs", "express", "python", "django", "mongodb", "mysql", "postgresql",
  "supabase", "sqlite", "git", "github", "vercel", "docker", "jest", "cypress", "aws",
  "ci/cd", "testing", "accessibility", "rest", "graphql", "figma",
];

function statusFromScore(score: number): CheckStatus {
  if (score >= 80) return "pass";
  if (score >= 55) return "warn";
  return "fail";
}

function words(value: string) {
  return value.toLowerCase().match(/[a-z0-9+#./-]+/g) ?? [];
}

function resumeText(content: ResumeContent) {
  const parts = [
    content.personal.fullName,
    content.personal.title,
    content.summary,
    content.selfPr,
    ...content.skills.map((item) => item.name),
    ...content.experience.flatMap((item) => [
      item.company,
      item.position,
      item.description,
      ...item.achievements,
      ...(item.technologies ?? []),
    ]),
    ...content.projects.flatMap((item) => [
      item.name,
      item.role,
      item.description,
      item.features,
      item.challenges,
      item.contribution,
      item.result,
      ...item.technologies,
    ]),
    ...content.education.map((item) => `${item.school} ${item.degree} ${item.field} ${item.description}`),
    ...content.languages.map((item) => `${item.name} ${item.detail}`),
    ...content.certifications.map((item) => item.name),
  ];
  return parts.join(" \n ");
}

function userTechnologies(content: ResumeContent) {
  const names = new Set<string>();
  content.skills.forEach((item) => {
    if (item.name.trim()) names.add(item.name.trim());
  });
  content.experience.forEach((item) => {
    (item.technologies ?? []).forEach((tech) => {
      if (tech.trim()) names.add(tech.trim());
    });
  });
  content.projects.forEach((item) => {
    item.technologies.forEach((tech) => {
      if (tech.trim()) names.add(tech.trim());
    });
  });
  return [...names];
}

function extractKnownTerms(text: string) {
  const haystack = text.toLowerCase();
  return TECH.filter((term) => haystack.includes(term.replace(".", "")) || haystack.includes(term)).map((term) => {
    if (term === "nextjs") return "Next.js";
    if (term === "nodejs") return "Node.js";
    if (term === "ci/cd") return "CI/CD";
    return term[0] ? term[0].toUpperCase() + term.slice(1) : term;
  });
}

export function completionPercent(content: ResumeContent): { percent: number; checks: AnalysisIssue[] } {
  const checks: AnalysisIssue[] = [
    {
      id: "contact",
      section: "personal",
      title: "Contact information",
      detail: content.personal.fullName && content.personal.email ? "Name and email are present." : "Add your full name and email.",
      status: content.personal.fullName && content.personal.email ? "pass" : "fail",
    },
    {
      id: "summary",
      section: "summary",
      title: "Professional summary",
      detail: content.summary.trim().length >= 80 ? "Summary is filled in." : "Write a short professional summary.",
      status: content.summary.trim().length >= 80 ? "pass" : content.summary.trim() ? "warn" : "fail",
    },
    {
      id: "experience",
      section: "experience",
      title: "Experience",
      detail: content.experience.length ? `${content.experience.length} role(s) added.` : "Add at least one experience entry.",
      status: content.experience.length ? "pass" : "fail",
    },
    {
      id: "skills",
      section: "skills",
      title: "Skills",
      detail: content.skills.length >= 4 ? "Skill list looks structured." : "Add the technologies you actually use.",
      status: content.skills.length >= 4 ? "pass" : content.skills.length ? "warn" : "fail",
    },
    {
      id: "projects",
      section: "projects",
      title: "Projects",
      detail: content.projects.length ? "Projects help developers stand out." : "Consider adding a project if you have one.",
      status: content.projects.length ? "pass" : "warn",
    },
    {
      id: "education",
      section: "education",
      title: "Education",
      detail: content.education.length ? "Education is present." : "Add education if it applies.",
      status: content.education.length ? "pass" : "warn",
    },
    {
      id: "languages",
      section: "languages",
      title: "Languages",
      detail: content.languages.length ? "Languages are listed." : "Add languages, including Japanese if relevant.",
      status: content.languages.length ? "pass" : "warn",
    },
  ];
  const weights = { pass: 1, warn: 0.55, fail: 0 };
  const percent = Math.round((checks.reduce((sum, item) => sum + weights[item.status], 0) / checks.length) * 100);
  return { percent, checks };
}

function analyzeSummary(content: ResumeContent): { cards: ScoreCard[]; suggestion: string | null } {
  const summary = content.summary.trim();
  const techs = userTechnologies(content);
  const mentioned = techs.filter((tech) => summary.toLowerCase().includes(tech.toLowerCase()));
  const lengthOk = summary.length >= 120 && summary.length <= 900;
  const specific = /\d|%|users|teams|production|shipped/i.test(summary) || content.experience.some((item) => summary.toLowerCase().includes(item.company.toLowerCase()));
  const titleHit = content.personal.title && summary.toLowerCase().includes(content.personal.title.toLowerCase().split(" ")[0] ?? "");
  const ats = !/[★●■]/.test(summary);

  const cards: ScoreCard[] = [
    { label: "Length", score: lengthOk ? 90 : summary ? 60 : 20, status: lengthOk ? "pass" : summary ? "warn" : "fail", note: lengthOk ? "Length is in a useful range." : "Aim for 2–4 sentences." },
    { label: "Specificity", score: specific ? 88 : 58, status: specific ? "pass" : "warn", note: specific ? "Includes concrete detail from your content." : "Tie the summary to a company, product, or stack you already listed." },
    { label: "Technical keywords", score: mentioned.length ? 90 : 50, status: mentioned.length ? "pass" : "warn", note: mentioned.length ? `Uses: ${mentioned.slice(0, 5).join(", ")}.` : "Mention technologies from your skills list if they belong in the summary." },
    { label: "Target position", score: titleHit ? 86 : 55, status: titleHit ? "pass" : "warn", note: titleHit ? "References your target title." : "Name the role you want if it matches your experience." },
    { label: "ATS readability", score: ats ? 92 : 40, status: ats ? "pass" : "fail", note: ats ? "Plain text that parsers can read." : "Remove decorative symbols from the summary." },
  ];

  let suggestion: string | null = null;
  if (summary && mentioned.length && !/built|developed|implement/i.test(summary)) {
    const first = mentioned[0];
    suggestion = `${content.personal.title || "Software developer"} focused on ${mentioned.slice(0, 3).join(", ")}. ${first ? `Your summary mentions ${first} but does not explain what you built with it.` : ""}`.trim();
  }
  if (!summary && (content.personal.title || techs.length)) {
    const stack = techs.slice(0, 4).join(", ");
    suggestion = [content.personal.title, stack ? `with experience in ${stack}` : ""].filter(Boolean).join(" ") + ".";
  }

  const unusedTechInSummary = techs.filter((tech) => !summary.toLowerCase().includes(tech.toLowerCase()));
  if (summary.toLowerCase().includes("react") && !/built|developed|implement/i.test(summary)) {
    suggestion = "Your summary mentions React but does not explain what you built with it. Add the kind of interface or product you actually shipped, using only work you have done.";
  }
  void unusedTechInSummary;

  return { cards, suggestion };
}

function rewriteBullet(text: string, techs: string[]) {
  const trimmed = text.trim();
  if (!trimmed) return "";
  const lower = trimmed.toLowerCase();
  const tech = techs.find((item) => lower.includes(item.toLowerCase()));
  if (/^worked on /i.test(trimmed) && tech) {
    return `Developed ${trimmed.replace(/^worked on /i, "")} using ${tech}.`;
  }
  if (/^worked on /i.test(trimmed)) {
    return `Developed ${trimmed.replace(/^worked on /i, "")}.`;
  }
  return "";
}

function analyzeExperience(content: ResumeContent): ExperienceQuality[] {
  const techs = userTechnologies(content);
  return content.experience.map((item) => {
    const blob = `${item.description} ${item.achievements.join(" ")}`.toLowerCase();
    const hasVerb = ACTION_VERBS.some((verb) => blob.includes(verb));
    const hasWeak = WEAK_PHRASES.some((phrase) => blob.includes(phrase));
    const hasTech = techs.some((tech) => blob.includes(tech.toLowerCase())) || (item.technologies ?? []).length > 0;
    const hasNumber = /\d/.test(blob);
    const specific = item.company && item.position && (item.description.trim() || item.achievements.some(Boolean));

    const weakLine = item.achievements.find((line) => /worked on /i.test(line)) ?? ( /worked on /i.test(item.description) ? item.description : "");
    const suggestion = weakLine ? rewriteBullet(weakLine, techs.length ? techs : item.technologies ?? []) : undefined;

    const scores: ScoreCard[] = [
      { label: "Clarity", score: specific ? 88 : 45, status: specific ? "pass" : "fail", note: specific ? "Role and company are clear." : "Add company, position, and what you did." },
      { label: "Action verbs", score: hasVerb && !hasWeak ? 90 : hasVerb ? 70 : 48, status: hasVerb && !hasWeak ? "pass" : "warn", note: hasVerb ? "Uses action-oriented language." : "Start bullets with verbs such as Developed or Implemented." },
      { label: "Technical detail", score: hasTech ? 90 : 50, status: hasTech ? "pass" : "warn", note: hasTech ? "Mentions technologies from your stack." : "Name tools you actually used on this role." },
      { label: "Specificity", score: item.achievements.filter((line) => line.trim().length > 24).length ? 84 : 58, status: item.achievements.some((line) => line.trim().length > 24) ? "pass" : "warn", note: "Prefer one idea per bullet." },
      { label: "Measurable impact", score: hasNumber ? 86 : 52, status: hasNumber ? "pass" : "warn", note: hasNumber ? "Includes a concrete figure you provided." : "Consider adding a measurable outcome if you have one. Do not invent numbers." },
      { label: "ATS keywords", score: hasTech ? 88 : 50, status: hasTech ? "pass" : "warn", note: "Plain-language technologies help parsers." },
    ];
    return { id: item.id, company: item.company || "Untitled role", scores, suggestion: suggestion || undefined };
  });
}

function keywordReport(content: ResumeContent, extraText = ""): KeywordReport {
  const haystack = `${resumeText(content)} ${extraText}`.toLowerCase();
  const target = content.preferences.targetPosition || "Software Engineer";
  const wanted = ROLE_KEYWORDS[target] ?? ROLE_KEYWORDS["Software Engineer"] ?? [];
  const matched = wanted.filter((term) => haystack.includes(term.toLowerCase()));
  const missing = wanted.filter((term) => !haystack.includes(term.toLowerCase()));
  return { matched, missing };
}

function analyzeJapanese(content: ResumeContent): { cards: ScoreCard[]; overall: number; suggestions: LanguageSuggestion[] } {
  const text = `${content.summary}\n${content.selfPr}`;
  const hasJapanese = /[\u3040-\u30ff\u4e00-\u9faf]/.test(text);
  const hasLang = content.languages.some((item) => /japanese|日本語/i.test(item.name));
  const hasJlpt = content.certifications.some((item) => /jlpt/i.test(item.name)) || content.languages.some((item) => /jlpt|n[1-5]/i.test(item.detail));
  const japanTemplate = false;
  void japanTemplate;

  const suggestions: LanguageSuggestion[] = [];
  const casual = [
    { from: /を使って(.+?)を作りました/g, to: "を使用した$1の開発に取り組みました", why: "Sounds more professional for a Japanese 職務経歴書." },
    { from: /やりました/g, to: "担当しました", why: "Business Japanese prefers 担当しました over やりました." },
  ];
  casual.forEach((rule) => {
    if (rule.from.test(text)) {
      suggestions.push({
        original: text.match(rule.from)?.[0] ?? "",
        suggested: text.replace(rule.from, rule.to),
        why: rule.why,
      });
    }
  });

  const cards: ScoreCard[] = [
    {
      label: "Technical fit",
      score: userTechnologies(content).length >= 5 ? 90 : 62,
      status: userTechnologies(content).length >= 5 ? "pass" : "warn",
      note: "Japanese IT hiring looks for a clear skill inventory.",
    },
    {
      label: "Clarity",
      score: content.experience.length ? 82 : 50,
      status: content.experience.length ? "pass" : "warn",
      note: "Recruiters expect company, period, and duties.",
    },
    {
      label: "Japanese job fit",
      score: hasLang || hasJlpt ? 84 : 60,
      status: hasLang || hasJlpt ? "pass" : "warn",
      note: hasLang || hasJlpt ? "Japanese ability is stated." : "Add Japanese level only if it is true (for example JLPT N4).",
    },
    {
      label: "Experience",
      score: content.experience.length >= 2 ? 80 : 64,
      status: content.experience.length >= 2 ? "pass" : "warn",
      note: "Internships and prior work both count if described clearly.",
    },
    {
      label: "ATS compatibility",
      score: 88,
      status: "pass",
      note: "Single-column text and standard headings remain the safest structure.",
    },
  ];
  if (hasJapanese) {
    cards.push({
      label: "Business Japanese",
      score: suggestions.length ? 70 : 86,
      status: suggestions.length ? "warn" : "pass",
      note: suggestions.length ? "Some phrasing can be more formal." : "No casual Japanese patterns were flagged.",
    });
  }

  const overall = Math.round(cards.reduce((sum, card) => sum + card.score, 0) / cards.length);
  return { cards, overall, suggestions };
}

function matchJob(content: ResumeContent): ResumeAnalysis["jobMatch"] {
  const jd = content.preferences.jobDescription.trim();
  if (!jd) return null;
  const resumeHay = resumeText(content).toLowerCase();
  const jdTerms = extractKnownTerms(jd);
  const uniqueJd = [...new Set(jdTerms)];
  const matched = uniqueJd.filter((term) => resumeHay.includes(term.toLowerCase()));
  const gaps = uniqueJd.filter((term) => !resumeHay.includes(term.toLowerCase()));
  const skillScore = uniqueJd.length ? Math.round((matched.length / uniqueJd.length) * 100) : 70;
  const expScore = content.experience.length ? 78 : 40;
  const projectScore = content.projects.length ? 88 : 55;
  const eduScore = content.education.length ? 100 : 70;
  const langScore = content.languages.length ? 80 : 50;
  const overall = Math.round(skillScore * 0.35 + expScore * 0.2 + projectScore * 0.2 + langScore * 0.1 + eduScore * 0.15);

  const recommendations: string[] = [];
  gaps.slice(0, 3).forEach((term) => {
    recommendations.push(`The job description mentions ${term}. Consider adding it if you have genuine experience with it.`);
  });
  if (matched.includes("TypeScript") && content.skills[0] && content.skills[0].name.toLowerCase() !== "typescript") {
    recommendations.push("The job description emphasizes TypeScript. Move your TypeScript experience higher in your skills and project sections if it accurately represents your experience.");
  }
  if (!recommendations.length) {
    recommendations.push("No automatic edits are required. Keep claims limited to work you have actually done.");
  }

  return {
    overall,
    breakdown: [
      { label: "Technical skills", score: skillScore, status: statusFromScore(skillScore), note: `${matched.length} of ${uniqueJd.length || 0} detected technologies appear on your resume.` },
      { label: "Experience", score: expScore, status: statusFromScore(expScore), note: content.experience.length ? "Experience section is present." : "Information not provided." },
      { label: "Projects", score: projectScore, status: statusFromScore(projectScore), note: content.projects.length ? "Projects are listed." : "Consider adding a relevant project if you have one." },
      { label: "Education", score: eduScore, status: statusFromScore(eduScore), note: content.education.length ? "Education is listed." : "Information not provided." },
      { label: "Languages", score: langScore, status: statusFromScore(langScore), note: content.languages.length ? "Languages are listed." : "Information not provided." },
      { label: "Keywords", score: skillScore, status: statusFromScore(skillScore), note: "Keyword overlap is based only on text you provided." },
    ],
    matched,
    gaps,
    recommendations,
  };
}

function preflight(resume: Resume): AnalysisIssue[] {
  const { content, design } = resume;
  return [
    { id: "a4", section: "review", title: "A4 format", detail: "Export uses A4 portrait pages.", status: "pass" },
    { id: "contact-pf", section: "personal", title: "Contact information", detail: content.personal.email || content.personal.phone ? "Contact details are present." : "Add email or phone before sending.", status: content.personal.email || content.personal.phone ? "pass" : "fail" },
    { id: "type", section: "review", title: "Readable typography", detail: `${design.fontSize}pt body, ${design.headingSize}pt headings.`, status: design.fontSize >= 9 ? "pass" : "warn" },
    { id: "ats-pf", section: "review", title: "ATS-friendly structure", detail: design.atsFriendly ? "ATS-friendly mode is on." : "ATS-friendly mode is off. Turn it on for parser-first applications.", status: design.atsFriendly ? "pass" : "warn" },
    { id: "links", section: "review", title: "Links detected", detail: [content.personal.github, content.personal.linkedin, ...content.projects.map((item) => item.url || item.githubUrl)].filter(Boolean).length ? "URLs are present in the document." : "No URLs were found.", status: "pass" },
    { id: "overlap", section: "review", title: "No overlapping elements", detail: "Export slices pages on whitespace so letters are not cut.", status: "pass" },
  ];
}

export function analyzeResume(resume: Resume): ResumeAnalysis {
  const content: ResumeContent = {
    ...resume.content,
    preferences: { ...DEFAULT_PREFERENCES, ...resume.content.preferences },
  };
  const design = resume.design;
  const completion = completionPercent(content);
  const coach = analyzeSummary(content);
  const experience = analyzeExperience(content);
  const keywords = keywordReport(content, content.preferences.jobDescription);
  const japanese = analyzeJapanese(content);
  const jobMatch = matchJob(content);

  const categoryScores: ScoreCard[] = [
    { label: "Contact information", score: content.personal.email && content.personal.fullName ? 100 : 40, status: content.personal.email && content.personal.fullName ? "pass" : "fail", note: "Name and email are required." },
    { label: "Skills", score: Math.min(100, content.skills.length * 12), status: content.skills.length >= 5 ? "pass" : "warn", note: "Structured skill lists parse more reliably than bars." },
    { label: "Experience", score: content.experience.length ? 82 : 30, status: content.experience.length ? "pass" : "fail", note: "Use action + technology + contribution. Do not invent results." },
    { label: "Projects", score: content.projects.length ? 90 : 50, status: content.projects.length ? "pass" : "warn", note: "Projects matter for developer hiring in Japan." },
    { label: "Education", score: content.education.length ? 100 : 60, status: content.education.length ? "pass" : "warn", note: content.education.length ? "Education is present." : "Information not provided." },
    { label: "Keywords", score: keywords.matched.length ? Math.min(100, 50 + keywords.matched.length * 8) : 40, status: keywords.matched.length >= 3 ? "pass" : "warn", note: "Only skills you listed are treated as present." },
    { label: "Formatting", score: design.atsFriendly ? 94 : 78, status: design.atsFriendly ? "pass" : "warn", note: "ATS-friendly mode prioritizes clear text structure and machine-readable formatting." },
  ];

  const readiness: ScoreCard[] = [
    { label: "ATS compatibility", score: design.atsFriendly ? 88 : 74, status: design.atsFriendly ? "pass" : "warn", note: "This is a structure estimate, not a guarantee from any vendor." },
    { label: "Job match", score: jobMatch?.overall ?? 0, status: jobMatch ? statusFromScore(jobMatch.overall) : "warn", note: jobMatch ? "Compared with the pasted job description." : "Paste a job description to score this category." },
    { label: "Content quality", score: Math.round(coach.cards.reduce((s, c) => s + c.score, 0) / coach.cards.length), status: "warn", note: "Based on length, verbs, and technologies you entered." },
    { label: "Technical relevance", score: Math.min(100, 40 + userTechnologies(content).length * 6), status: userTechnologies(content).length >= 6 ? "pass" : "warn", note: "Uses only skills and tools from your resume." },
    { label: "Japanese job fit", score: japanese.overall, status: statusFromScore(japanese.overall), note: "Recruiter-style assessment, not a hiring prediction." },
    { label: "Formatting", score: design.atsFriendly ? 94 : 80, status: design.atsFriendly ? "pass" : "warn", note: "Single column and semantic headings help parsers." },
  ];

  return {
    completion: completion.percent,
    checks: completion.checks,
    coach: coach.cards,
    summarySuggestion: coach.suggestion,
    experience,
    readiness,
    categories: categoryScores,
    keywords,
    japaneseReview: japanese.cards,
    japaneseOverall: japanese.overall,
    languageSuggestions: japanese.suggestions,
    jobMatch,
    preflight: preflight(resume),
  };
}

export function reviewItems(analysis: ResumeAnalysis): AnalysisIssue[] {
  return [
    ...analysis.checks,
    {
      id: "jp",
      section: "japanese",
      title: "Japanese optimization",
      detail: "Recruiter-style checks are available in Analysis.",
      status: analysis.japaneseOverall >= 75 ? "pass" : "warn",
    },
    {
      id: "ats",
      section: "review",
      title: "ATS structure",
      detail: analysis.readiness.find((item) => item.label === "ATS compatibility")?.note ?? "",
      status: analysis.readiness.find((item) => item.label === "ATS compatibility")?.status ?? "warn",
    },
    {
      id: "job",
      section: "job",
      title: "Job description match",
      detail: analysis.jobMatch ? `Match ${analysis.jobMatch.overall}%.` : "Paste a job description to compare.",
      status: analysis.jobMatch ? statusFromScore(analysis.jobMatch.overall) : "warn",
    },
  ];
}
