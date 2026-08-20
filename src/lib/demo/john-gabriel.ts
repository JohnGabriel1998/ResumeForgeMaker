import { DEFAULT_DESIGN, DEFAULT_PREFERENCES, DEFAULT_SECTION_ORDER } from "@/lib/resume/defaults";
import type { ResumeContent, ResumeDesign } from "@/types/resume";

export const DEMO_RESUME_TITLE = "Software Developer Resume";

function demoId(n: number): string {
  return `00000000-0000-4000-8000-${n.toString().padStart(12, "0")}`;
}

export function createDemoContent(): ResumeContent {
  let n = 0;
  const id = () => demoId(++n);
  return {
    personal: {
      fullName: "John Gabriel Bagacina",
      nativeName: "",
      kanaName: "バガシナ ジョンガブリエル",
      title: "Software Developer",
      email: "john.gabriel.bagacina@email.com",
      phone: "+63 917 555 0142",
      location: "Cebu City, Philippines",
      website: "https://johngabriel.dev",
      linkedin: "https://linkedin.com/in/john-gabriel-bagacina",
      github: "https://github.com/johngabriel",
      photoUrl: "",
      birthDate: "1998-09-25",
      gender: "Male",
      nationality: "Filipino",
      visaStatus: "",
      japaneseLevel: "JLPT N4",
      desiredLocations: "Tokyo, Kanagawa, Saitama, Chiba, Osaka, Kyoto, Nara, Fukuoka, Nagasaki, Okinawa",
      relocation: "Possible depending on conditions",
    },
    summary:
      "Software developer focused on building reliable web applications with TypeScript, React, and PostgreSQL. Comfortable working across the stack — from accessible interfaces to database design and deployment. I care about clean architecture, thoughtful UX, and shipping software that holds up in production.",
    selfPr:
      "I take responsibility for finishing what I start and keep learning new tools until I can use them in real work. In web development I have built applications with React, TypeScript, Node.js, Express, and MongoDB, including task and expense management apps. When something is unclear I research, try again, and stay with the problem until it is solved. Living and studying in Japan taught me to keep going in both language and engineering. I want to keep absorbing new technology and contribute as a reliable teammate.",
    experience: [
      {
        id: id(),
        company: "Brightpath Labs",
        position: "Software Developer",
        location: "Remote",
        startDate: "2024-01",
        endDate: "",
        current: true,
        employmentType: "Intern",
        description:
          "Build and maintain customer-facing product surfaces for a B2B operations platform used by growing teams.",
        achievements: [
          "Shipped dashboard features in Next.js and TypeScript used daily by operations and finance teams",
          "Designed PostgreSQL schemas and Row Level Security policies for a multi-tenant SaaS",
          "Reduced average dashboard load time by 40% through query optimization and targeted caching",
          "Partnered with design to grow an accessible internal component library adopted across three products",
        ],
        technologies: ["Next.js", "TypeScript", "PostgreSQL"],
      },
      {
        id: id(),
        company: "Harbor Software",
        position: "Junior Software Developer",
        location: "Cebu City, Philippines",
        startDate: "2022-06",
        endDate: "2023-12",
        current: false,
        employmentType: "Full-time",
        description:
          "Worked on web applications for regional clients, contributing to both frontend implementation and API development.",
        achievements: [
          "Implemented REST APIs in Node.js and integrated email/password authentication with session handling",
          "Migrated legacy jQuery views to React incrementally without interrupting production traffic",
          "Added automated tests around billing and onboarding flows, catching regressions before release",
          "Participated in code review and weekly architecture discussions with senior engineers",
        ],
        technologies: ["React", "Node.js"],
      },
      {
        id: id(),
        company: "CityWorks Digital",
        position: "Web Development Intern",
        location: "Cebu City, Philippines",
        startDate: "2022-01",
        endDate: "2022-05",
        current: false,
        employmentType: "Intern",
        description:
          "Supported the engineering team on internal tools used by city operations staff.",
        achievements: [
          "Built admin screens for scheduling and issue tracking with React and a REST backend",
          "Wrote documentation for local setup, deployment, and common support cases",
        ],
        technologies: ["React"],
      },
    ],
    education: [
      {
        id: id(),
        school: "University of San Carlos",
        degree: "Bachelor of Science",
        field: "Information Technology",
        location: "Cebu City, Philippines",
        startDate: "2018-06",
        endDate: "2022-04",
        current: false,
        description:
          "Coursework in data structures, databases, software engineering, and human-computer interaction. Capstone: a scheduling platform for university student organizations.",
      },
    ],
    skills: [
      { id: id(), name: "TypeScript", level: "advanced", category: "Languages" },
      { id: id(), name: "JavaScript", level: "advanced", category: "Languages" },
      { id: id(), name: "SQL", level: "advanced", category: "Languages" },
      { id: id(), name: "HTML/CSS", level: "advanced", category: "Languages" },
      { id: id(), name: "React", level: "advanced", category: "Frontend" },
      { id: id(), name: "Next.js", level: "advanced", category: "Frontend" },
      { id: id(), name: "Tailwind CSS", level: "advanced", category: "Frontend" },
      { id: id(), name: "Node.js", level: "intermediate", category: "Backend" },
      { id: id(), name: "PostgreSQL", level: "advanced", category: "Backend" },
      { id: id(), name: "Supabase", level: "intermediate", category: "Backend" },
      { id: id(), name: "Git", level: "advanced", category: "Tools" },
      { id: id(), name: "Vercel", level: "intermediate", category: "Tools" },
      { id: id(), name: "GitHub Actions", level: "intermediate", category: "Tools" },
      { id: id(), name: "Figma", level: "intermediate", category: "Tools" },
    ],
    projects: [
      {
        id: id(),
        name: "Northstar Inventory",
        role: "Full-stack developer",
        description:
          "Inventory and restocking tool for small retailers. Supports low-stock alerts, supplier records, and CSV import so shop owners can replace spreadsheet tracking without a long onboarding process.",
        technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
        features: "",
        challenges: "",
        contribution: "",
        result: "",
        url: "https://northstar-inventory.demo",
        githubUrl: "https://github.com/johngabriel/northstar-inventory",
      },
      {
        id: id(),
        name: "PulseBoard",
        role: "Frontend developer",
        description:
          "Operations dashboard that pulls status from multiple internal APIs into a single live view. Includes role-based access, saved filters, and exportable weekly summaries.",
        technologies: ["React", "Node.js", "PostgreSQL", "Supabase"],
        features: "",
        challenges: "",
        contribution: "",
        result: "",
        url: "https://pulseboard.demo",
        githubUrl: "https://github.com/johngabriel/pulseboard",
      },
      {
        id: id(),
        name: "CiteKeep",
        role: "Solo developer",
        description:
          "Citation organizer for students writing research papers. Stores sources, generates formatted references, and keeps notes attached to each entry.",
        technologies: ["TypeScript", "React", "SQLite"],
        features: "",
        challenges: "",
        contribution: "",
        result: "",
        url: "",
        githubUrl: "https://github.com/johngabriel/citekeep",
      },
    ],
    certifications: [
      {
        id: id(),
        name: "JLPT N4",
        issuer: "Japan Foundation / JEES",
        date: "2024-07",
        url: "",
      },
      {
        id: id(),
        name: "Meta Front-End Developer",
        issuer: "Meta / Coursera",
        date: "2023-08",
        url: "https://coursera.org/professional-certificates/meta-front-end-developer",
      },
      {
        id: id(),
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        date: "2024-03",
        url: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
      },
    ],
    languages: [
      {
        id: id(),
        name: "English",
        proficiency: "full-professional",
        detail: "",
      },
      {
        id: id(),
        name: "Filipino",
        proficiency: "native",
        detail: "",
      },
      {
        id: id(),
        name: "Japanese",
        proficiency: "limited",
        detail: "JLPT N4",
      },
    ],
    awards: [
      {
        id: id(),
        name: "Best Capstone Project",
        organization: "College of Computer Studies, University of San Carlos",
        date: "2022-04",
        description:
          "Awarded for a scheduling platform used by student organizations to coordinate rooms, officers, and event approvals.",
      },
      {
        id: id(),
        name: "Dean's Lister",
        organization: "University of San Carlos",
        date: "2021-12",
        description: "Recognized for academic standing in the information technology program.",
      },
    ],
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    hiddenSections: [],
    preferences: {
      ...DEFAULT_PREFERENCES,
      targetPosition: "Software Engineer",
      companyType: "Japanese IT Company",
    },
  };
}

export function createDemoDesign(): ResumeDesign {
  return {
    ...DEFAULT_DESIGN,
    template: "developer",
    font: "inter",
    primaryColor: "#0F172A",
  };
}
