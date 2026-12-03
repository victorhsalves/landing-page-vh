export type Language = "pt" | "en";

export interface NavItem {
  id: string;
  label: string;
}

export interface Metric {
  from: number;
  to: number;
  prefix?: string;
  suffix: string;
  label: string;
}

export interface ExperienceItem {
  company: string;
  logo: string;
  logoDark?: boolean;
  role: string;
  period: string;
  remote: boolean;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ProjectItem {
  name: string;
  description: string;
  stack: string[];
  url?: string;
  repoUrl?: string;
}

export interface Dictionary {
  meta: { title: string; description: string; htmlLang: string };
  nav: {
    items: NavItem[];
    skipToContent: string;
    toggleMenu: string;
    switchLanguage: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    subtitle: string;
    primaryCta: string;
    contactCta: string;
    secondaryCta: string;
    scroll: string;
    availability: string;
  };
  metrics: { title: string; items: Metric[] };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    skills: SkillGroup[];
  };
  experience: {
    eyebrow: string;
    title: string;
    present: string;
    remote: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    comingSoon: string;
    visit: string;
    repository: string;
    previousPage: string;
    nextPage: string;
    pageStatus: string;
    items: ProjectItem[];
  };
  credentials: {
    education: {
      title: string;
      school: string;
      degree: string;
      period: string;
    };
    languages: { title: string; items: { name: string; level: string }[] };
    certifications: { title: string; publication: string; items: string[] };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whatsapp: string;
    email: string;
    linkedin: string;
    github: string;
    downloadCv: string;
    copyEmail: string;
    copiedEmail: string;
    opensNewTab: string;
    cvFile: string;
  };
  footer: { rights: string };
}
