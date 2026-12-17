/**
 * All site copy lives here, sourced only from the resume (Dec 2026 version).
 * The website and /resume (and therefore resume.pdf) both render from this file.
 */

export const person = {
  name: "Bahabelom Gebremedhn Hailu",
  shortName: "Bahabelom",
  initials: "BG",
  role: "Software Engineer",
  focus: "Speech & Language Technology for Ethiopian Languages",
  headline: "Software Engineer · Speech & Language Technology",
  location: "Addis Ababa, Ethiopia",
  workMode: "Remote",
  email: "bahabelomgebremedhn2@gmail.com",
  phone: "+251 943 63 3664",
  phoneHref: "tel:+251943633664",
  links: {
    portfolio: "https://bahabelom.vercel.app",
    github: "https://github.com/bahabelom",
    linkedin: "https://linkedin.com/in/bahabelom",
  },
  current: { company: "Lesan AI", label: "Software Engineer at Lesan AI" },
} as const;

export const hero = {
  valueLine:
    "I build production software for Ethiopia, from live speech recognition and captioning in Amharic and Tigrinya to the enterprise and public-service platforms that run organizations.",
  facts: [
    { value: "5 years", label: "building production systems" },
    { value: "ASR · TTS · MT", label: "speech & language AI" },
    { value: "Full-stack", label: "web, mobile & backend systems" },
    { value: "3", label: "working languages: Tigrinya, Amharic, English" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a software engineer based in Addis Ababa. At Lesan AI I work across the speech and language stack for Ethiopian languages: speech recognition (ASR), text-to-speech (TTS) and machine translation (MT), from model evaluation and datasets to the products people use, like live radio captioning for deaf and hard-of-hearing listeners.",
    "Before that, I spent four years turning paper-based processes into working software: court case and appeals tracking for the Tigray Justice Bureau, HR and payroll for the Tigray Education Bureau, and fundraising for the Tigray Development Association. Most recently I built backend services for Selamnew Workspace, an HR and OKR SaaS platform.",
    "I care about software that works for the people it's built for, in their own language. Next, I want to go deeper into AI so more African communities can use technology without a language barrier.",
  ],
};

export type Role = {
  company: string;
  companyUrl?: string;
  title: string;
  titleNote?: string;
  period: string;
  location: string;
  summary?: string;
  highlights: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    company: "Lesan AI",
    title: "Software Engineer · Development Team Lead",
    titleNote: "Part-time from Dec 2025, full-time from Feb 2026",
    period: "Dec 2025 – Present",
    location: "Remote · Germany-based",
    summary:
      "AI-powered speech and language platform for Amharic, Tigrinya and other Ethiopian and African languages.",
    highlights: [
      "Work across the speech and language stack: automatic speech recognition (ASR), text-to-speech (TTS) and machine translation (MT) for Amharic, Tigrinya and other Ethiopian languages.",
      "Build live radio captioning that makes broadcasts accessible to deaf and hard-of-hearing listeners, combining real-time ASR with a live-streaming architecture.",
      "Run evaluations across ASR, TTS and machine translation models, comparing versions and reporting on quality to guide improvements. Prepare and validate speech and text datasets, including regional dialect variation.",
      "Own platform features end to end: billing and payments, real-time streaming services, mobile apps, and call-centre and IVR tooling, working with the AI/ML and product teams from design to release.",
    ],
    tags: ["ASR", "TTS", "Machine Translation", "Real-time Streaming", "Model Evaluation", "Mobile"],
  },
  {
    company: "IE Network Solutions",
    title: "Software Developer · Backend Team Lead",
    period: "May 2025 – Mar 2026",
    location: "Addis Ababa",
    highlights: [
      "Led the backend team, coordinating design, development and delivery of the platform's backend services.",
      "Designed, built and maintained NestJS microservices across multiple enterprise platforms, improving modularity and independent deployment.",
      "Contributed to Selamnew Workspace, a SaaS platform for HR, OKR tracking, payroll, time and attendance, and performance management.",
      "Built supply chain, inventory and project management systems for enterprise clients, and optimized database queries to reduce API latency.",
    ],
    tags: ["NestJS", "React", "Next.js", "Laravel", "PostgreSQL", "Docker", "Microservices"],
  },
  {
    company: "Pilasa Technologies PLC",
    title: "Full-Stack Developer",
    titleNote: "Promoted from Junior Web Developer, 2021 – 2023",
    period: "May 2021 – May 2025",
    location: "Mekelle",
    highlights: [
      "Digitized court case submissions, appeals tracking and legal document routing for the Tigray Justice Bureau, replacing a fully paper-based process.",
      "Automated staff records, leave, payroll and reporting for the Tigray Education Bureau.",
      "Led development of a secure donation and fundraising platform for the Tigray Development Association, with multiple payment gateways, donor management and campaign tracking.",
      "Architected front-end and back-end layers and contributed to infrastructure, CI/CD and deployment decisions.",
    ],
    tags: ["Laravel", "React", "Next.js", "Express.js", "TypeScript", "MySQL"],
  },
];

export type Project = {
  slug: string;
  title: string;
  org: string;
  year: string;
  visual: "waveform" | "services" | "workflow" | "campaign";
  problem: string;
  role: string;
  stack: string[];
  outcome: string;
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "speech-language-ai",
    title: "Speech & Language AI for Ethiopian Languages",
    org: "Lesan AI",
    year: "2025 – Present",
    visual: "waveform",
    problem:
      "Most speech and language tools don't support Amharic, Tigrinya and other Ethiopian languages, so their speakers are left out of voice, translation and accessibility technology.",
    role: "Engineer across the stack: speech recognition (ASR), text-to-speech (TTS) and machine translation (MT), model evaluation and dataset preparation, plus the streaming, mobile, payments and IVR features around them.",
    stack: ["ASR", "TTS", "Machine Translation", "Live Captioning", "Model Evaluation"],
    outcome:
      "Speech and language products for Ethiopian languages, including live radio captioning for deaf and hard-of-hearing listeners, with a research paper in preparation.",
  },
  {
    slug: "selamnew-workspace",
    title: "Selamnew Workspace",
    org: "IE Network Solutions",
    year: "2025 – 2026",
    visual: "services",
    problem:
      "Organizations needed one platform for HR, OKRs, payroll, time and attendance, and performance management.",
    role: "Designed and built core backend services for the platform and its sister products.",
    stack: ["NestJS", "PostgreSQL", "Docker", "Microservices"],
    outcome: "A set of independently deployable microservices powering multiple enterprise platforms.",
    link: { label: "selamnew.com", href: "https://selamnew.com" },
  },
  {
    slug: "justice-bureau-case-workflow",
    title: "Case & Appeals Workflow System",
    org: "Tigray Justice Bureau · Pilasa",
    year: "2021 – 2025",
    visual: "workflow",
    problem:
      "Court case submissions, appeals and legal documents moved on paper between departments, making them slow to track.",
    role: "Full-stack developer on case submission, appeals tracking, document management and inter-department routing.",
    // TODO: confirm the exact stack for this project (taken from the Pilasa stack on the resume).
    stack: ["Laravel", "React", "MySQL"],
    outcome: "Replaced a fully paper-based process with a digital workflow.",
  },
  {
    slug: "tda-fundraising-platform",
    title: "Donation & Fundraising Platform",
    org: "Tigray Development Association · Pilasa",
    year: "2021 – 2025",
    visual: "campaign",
    problem:
      "A regional development association needed a secure way to run campaigns and accept donations online.",
    role: "Led development of the platform, from architecture to delivery.",
    // TODO: confirm the exact stack for this project (taken from the Pilasa stack on the resume).
    stack: ["Next.js", "Express.js", "Payment gateways"],
    outcome: "Live platform with multiple payment gateways, donor management and campaign tracking.",
  },
];

export const research = [
  {
    title: "Live Radio Captioning for Deaf and Hard-of-Hearing Listeners",
    status: "Paper in preparation",
    org: "Lesan AI",
    year: "2026",
    description:
      "A real-time speech recognition pipeline that transcribes live radio in Ethiopian languages, so deaf and hard-of-hearing people can follow news and programmes as they air.",
  },
  {
    title: "Dialect-Aware NLP for Ethiopian Languages",
    status: "Ongoing work",
    org: "Lesan AI",
    year: "2026",
    description:
      "Language technology that handles regional dialect variation in local Ethiopian languages, where most existing tools support only one standard variety.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI & Speech",
    items: [
      "ASR",
      "TTS",
      "Machine Translation",
      "Model Evaluation",
      "Dataset Preparation",
      "Real-time Transcription",
      "AI API Integration",
    ],
  },
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "Mobile Apps"] },
  {
    group: "Backend",
    items: ["NestJS", "Node.js", "Express.js", "Laravel", "REST API Design", "Microservices", "Real-time Streaming"],
  },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Query Optimization"] },
  { group: "DevOps", items: ["Docker", "CI/CD", "Linux", "Git", "GitHub"] },
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "Java", "C++"] },
];

export const spokenLanguages = [
  { name: "Tigrinya", level: "Native" },
  { name: "Amharic", level: "Fluent" },
  { name: "English", level: "Fluent" },
];

export const education = {
  degree: "B.Sc. in Computer Science",
  school: "Mekelle University",
  location: "Mekelle, Ethiopia",
  period: "Sep 2016 – Dec 2020",
  cgpa: "3.78 / 4.00",
  distinction: "Very Great Distinction",
  coursework: [
    "Artificial Intelligence",
    "Data Structures & Algorithms",
    "Algorithms & Complexity",
    "Linear Algebra",
    "Probability & Statistics",
    "Numerical Analysis",
    "Distributed Systems",
    "Computer Security",
  ],
  finalProjects:
    "Instructor Evaluation System for Mekelle University (Laravel, MVC) and an Online Healthcare mobile app (Android).",
};

export const leadership = [
  { role: "Development Team Lead", org: "Lesan AI", period: "2026 – Present" },
  { role: "Backend Team Lead", org: "IE Network Solutions", period: "2025 – 2026" },
  { role: "Vice President, Education Club", org: "School of Computing Students' Association, Mekelle University" },
  { role: "Secretary, Graduation Class Committee; Board Member, Peace Forum", org: "Mekelle University" },
];

export const training = [
  { name: "Machine Learning Crash Course", issuer: "Google" },
  { name: "Youth Entrepreneurship Training", issuer: "Mekelle University EDC with EDC-Ethiopia" },
  { name: "Employability & Career Development Strategies", issuer: "Mekelle University Career Center" },
];

/** Extra resume-only detail (kept off the website to keep it focused). */
export const resumeExtras = {
  summary:
    "Software engineer and team lead with five years of experience building production systems in Ethiopia, from digital public services for the Tigray Justice and Education Bureaus to enterprise SaaS platforms. Currently leads development at Lesan AI on speech and language technology for Ethiopian languages: live radio captioning for deaf and hard-of-hearing listeners, speech recognition, text-to-speech and machine translation, including model evaluation and dataset preparation. Aims to deepen AI expertise to build accessible, language-inclusive technology for African communities.",
  internship: {
    company: "Ethiopia Online Trade Registration and Licensing",
    title: "Data Encoder Intern",
    period: "Summer 2019",
    location: "Welkait, Tigray",
    highlight:
      "Registered new commercial institutions and supported licensing processes, ensuring accuracy and regulatory compliance.",
  },
  community: [
    "Member, Peer to Peer, Mekelle University: coordinated HIV, STD and birth-rate awareness campaigns.",
    "Group leader in course and final projects for four years; part-time lab assistant, School of Computing; volunteer in freshman registration.",
  ],
  extraTraining: ["3D Animation and Blender Workshop (certified)."],
};
