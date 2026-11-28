// ─────────────────────────────────────────────────────────────
// Central content source for the portfolio.
// Edit values here — every section reads from this file.
// ─────────────────────────────────────────────────────────────

export const GITHUB_URL = "https://github.com/MeiwildanFarrel";
export const LINKEDIN_URL =
  "https://linkedin.com/in/meiwildan-muhammad-farrel";
export const EMAIL = "farrelwldan@gmail.com";
export const PHONE = "+62 812-1566-2436";
// TODO: replace with the real CV path once the PDF is added to /public
export const CV_URL = "#";

export const PROFILE = {
  name: "Meiwildan Muhammad Farrel",
  shortName: "farrel",
  initials: "MF",
  roles: ["AI Developer", "Web Builder", "Future Project Manager"],
  bio: "Building AI-driven systems that learn, adapt, and create real impact.",
  university: "Telkom University Purwokerto",
  universityPeriod: "2023 – Present",
  gpa: "3.94 / 4.00",
  scholarship: "One Pipe Fully-Funded Scholarship Awardee",
};

export interface Project {
  name: string;
  fullName: string;
  year: string;
  role: string;
  stack: string[];
  achievement: string | null;
  privateRepo: boolean;
  image: string | null;
  /** Small caption shown on the screenshot, e.g. when it uses sample data. */
  imageNote?: string;
  description: string;
  github: string | null;
  liveUrl: string | null;
}

export const PROJECTS: Project[] = [
  {
    name: "Aksara",
    fullName: "Aksara – AI-Powered Adaptive Learning Platform",
    year: "2026",
    role: "Backend Developer / AI Engineer",
    stack: ["Python", "Node.js", "RAG", "Bayesian Knowledge Tracing", "Vector Database", "LLM API"],
    achievement: null,
    privateRepo: false,
    image: "/project/Aksara.png",
    description:
      "Conceived and developed a platform that turns uploaded course materials into gamified skill trees, AI-generated quizzes, and adaptive explanations powered by RAG and Bayesian Knowledge Tracing to match each learner's mastery level.",
    github: "https://github.com/MeiwildanFarrel/aksara",
    liveUrl: "https://aksara-orpin.vercel.app/login",
  },
  {
    name: "Dashboard Pimpinan",
    fullName: "Dashboard Pimpinan – Executive Dashboard for University Leadership (UP45)",
    year: "2026",
    role: "Full-Stack Web Developer",
    stack: ["Laravel 12", "PHP 8.4", "MySQL", "Tailwind CSS", "ApexCharts", "Alpine.js"],
    achievement: null,
    privateRepo: true,
    image: "/project/Dashboard-akademik.png",
    imageNote: "Screenshot uses sample data",
    description:
      "A read-only executive dashboard that gives the rector, deans, and heads of study programs one view of the whole university across 11 modules: academics, admissions, finance, HR, e-learning, research, alumni, partnerships, quality assurance, and library. Features per-user module access (RBAC), study-program filters, Excel export, an early-warning tab, and trend-based enrollment forecasts, built under strict data-privacy rules (aggregates only, no personal data on screen).",
    github: null,
    liveUrl: null,
  },
  {
    name: "Campus PMB",
    fullName: "Campus PMB – New Student Admissions System (UP45)",
    year: "2025",
    role: "Full-Stack Web Developer (User-Facing System)",
    stack: ["Laravel", "MySQL", "Tailwind CSS", "Bootstrap"],
    achievement: "Live Production System for Higher Education",
    privateRepo: true,
    image: "/project/PMB.png",
    description:
      "Implemented it in Laravel. Responsible for the full frontend and backend logic for the applicant side: public landing page, personal data forms, payment gateway, selection status tracking, and re-registration workflows.",
    github: null,
    liveUrl: "https://pmb.up45.ac.id/",
  },
  {
    name: "SIVIO",
    fullName: "SIVIO – AI-Powered Assistive Mobile App for Inclusivity",
    year: "2024",
    role: "UI/UX Designer",
    stack: ["Figma", "User Research", "Prototyping"],
    achievement: "National Top 165, InnoVillage by Telkom Indonesia 2024 · Secured Project Funding",
    privateRepo: false,
    image: "/project/Sivio.png",
    description:
      "Designed the end-to-end UI/UX for a social innovation app improving communication for deaf and mute students at SLB ABCD Kuncup Banyumas. Framed user flows for real-time Computer Vision sign-language-to-text translation and speech-to-text features, alongside an integrated dictionary and AI chatbot to build an inclusive learning environment.",
    github: null,
    liveUrl: null,
  },
  {
    name: "LogiCheck",
    fullName: "LogiCheck – Innovative Web Platform",
    year: "2025",
    role: "Project Researcher & Co-Ideator",
    stack: ["Academic Research", "Figma"],
    achievement: "Gold Medal · International Science and Invention Fair (ISIF) 2025",
    privateRepo: false,
    image: "/project/Logicheck.png",
    description:
      "Developed the core innovation concept, conducted UX research, and authored the scientific paper. Web development was executed by team developers based on this foundational research.",
    github: null,
    liveUrl: "https://logi-check.vercel.app/",
  },
  {
    name: "SportQuest",
    fullName: "SportQuest – Sport Gamification Platform",
    year: "2025",
    role: "Initial UI/UX Designer (Version 1)",
    stack: ["Figma"],
    achievement: "Credited in HKI · Funded by 2025 National Prototype Grant",
    privateRepo: true,
    image: "/project/Sportquest.png",
    description:
      "Structured UX framework, information architecture, and V1 design system for a gamified sport-tech platform managing match-making bookings and community engagement. Production app at sportquest.id has since evolved through iterations.",
    github: null,
    liveUrl: null,
  },
  {
    name: "BUMDes Arta Jaya",
    fullName: "Web Financial System – BUMDes Arta Jaya",
    year: "2024",
    role: "Full-Stack Web Developer",
    stack: ["Laravel", "MySQL", "Excel Integration", "SDLC Waterfall"],
    achievement: "Officially credited in Intellectual Property Rights (HKI)",
    privateRepo: true,
    image: "/project/Bumdes.png",
    description:
      "Refactored and enhanced a web-based financial system to automate village internet billing, migrating from manual Excel. Implemented RBAC, automated billing, installment tracking, and financial report export.",
    github: null,
    liveUrl: null,
  },
];

export type Scope = "International" | "National";

export interface Achievement {
  title: string;
  scope: Scope;
  detail: string;
  location: string;
  date: string;
  icon: "gold" | "presentation" | "rank" | "paper";
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Gold Medal — ISIF 2025",
    scope: "International",
    detail:
      "Education Category, awarded for the LogiCheck project at the International Science and Invention Fair.",
    location: "Bali, Indonesia (online)",
    date: "Nov 2025",
    icon: "gold",
  },
  {
    title: "2nd Best Presentation — SUT GPBL",
    scope: "International",
    detail:
      "Sustainable City programme, Suranaree University of Technology, Thailand.",
    location: "Thailand (Online)",
    date: "Jun 2025",
    icon: "presentation",
  },
  {
    title: "Top 165 — Innovillage",
    scope: "National",
    detail:
      "By Telkom Group, for the SIVIO AI sign-language video-call platform.",
    location: "Indonesia",
    date: "2024",
    icon: "rank",
  },
  {
    title: "Co-Author & Presenter — CENTIVE 2024",
    scope: "National",
    detail:
      "MOORA method paper, 4th National Conference on Informatics & Engineering.",
    location: "National Conference",
    date: "2024",
    icon: "paper",
  },
];

export interface SkillGroup {
  category: string;
  icon: "code" | "design" | "tools" | "creative";
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    category: "Development",
    icon: "code",
    items: ["Python", "PHP", "JavaScript", "TypeScript", "Laravel", "Next.js", "Node.js"],
  },
  {
    category: "AI & Databases",
    icon: "tools", // Gunakan ikon database/tools yang sesuai di komponen Anda
    items: ["RAG (Retrieval-Augmented Generation)", "Vector Databases", "MySQL", "LLM APIs Integration"],
  },
  {
    category: "Design & Research",
    icon: "design",
    items: ["Figma", "UI/UX Design", "Academic Research"],
  },
  {
    category: "Workflow & Cloud",
    icon: "creative", // Menggunakan slot kartu ke-4 yang kosong agar layout grid tetap simetris
    items: ["Git", "GitHub", "Vercel", "Supabase"],
  },
];


export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  detail: string;
}

export const WORK_EXPERIENCE: ExperienceItem[] = [
 
  {
    role: "Lab Assistant — Algorithm & Programming",
    org: "Telkom University",
    period: "Sep 2024 – Jan 2025",
    detail:
      "Guided students through programming logic and problem-solving in Python during practical lab sessions.",
  },
];

export const ORG_EXPERIENCE: ExperienceItem[] = [

  {
    role: "Head of Information & Communication",
    org: "International Volunteer",
    period: "Jun 2024 – Present",
    detail:
      "Led communication materials, public outreach, and content production.",
  },
  {
    role: "Committee Member — The Index",
    org: "Telkom University",
    period: "Sep 2024 – Oct 2026",
    detail:
      "Organized The Index 2024, 2025 & 2026, international cultural-exchange events.",
  },
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
