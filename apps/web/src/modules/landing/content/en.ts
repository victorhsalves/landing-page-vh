import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Victor Hugo Silva Alves | Senior Full Stack Developer",
    description:
      "Senior Full Stack Developer. Scalable architectures with Node.js, NestJS, React and cloud. Portfolio, experience and contact.",
    htmlLang: "en",
  },
  nav: {
    items: [
      { id: "about", label: "About" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "contact", label: "Contact" },
    ],
    skipToContent: "Skip to content",
    toggleMenu: "Open or close the menu",
    switchLanguage: "Switch language to Portuguese",
  },
  hero: {
    eyebrow: "Senior Full Stack Developer",
    titleStart: "I build systems that",
    titleAccent: "scale",
    titleEnd: "without losing elegance.",
    subtitle:
      "Over six years delivering high-demand platforms with Node.js, NestJS, React and cloud: from self-service kiosks in 90+ branches to fiscal pipelines processing millions of documents per month.",
    primaryCta: "View projects",
    contactCta: "Get in touch",
    secondaryCta: "Download resume",
    scroll: "Scroll to explore",
    availability: "Based in Brazil, working remotely",
  },
  metrics: {
    title: "Results that matter",
    items: [
      {
        from: 0,
        to: 1,
        suffix: "M+",
        label: "electronic invoices processed per month",
      },
      { from: 0, to: 500, suffix: "+", label: "business clients served" },
      {
        from: 0,
        to: 90,
        suffix: "+",
        label: "branches running the self-service kiosk",
      },
      {
        from: 60,
        to: 2,
        suffix: " min",
        label: "legal workflow time, down from 60 minutes",
      },
    ],
  },
  about: {
    eyebrow: "About",
    title: "Engineering with a product mindset",
    paragraphs: [
      "I am a computer engineer and have been building software since 2018. Today I work as a senior full stack developer, designing cloud-native architectures on GCP and OpenShift and leading a team of five developers technically.",
      "I value well-defined domains, automated testing and deliveries that truly remove manual work. From fiscal XML processing integrated with SEFAZ to React interfaces used daily by dozens of people, the focus is the same: reliability, clarity and scale.",
    ],
    skills: [
      { title: "Languages", items: ["TypeScript", "Python", "C#", "SQL"] },
      {
        title: "Backend and data",
        items: [
          "Node.js",
          "NestJS",
          ".NET Core",
          "Flask",
          "GraphQL",
          "PostgreSQL",
          "MongoDB",
          "Redis",
        ],
      },
      { title: "Frontend", items: ["React", "Next.js", "Vite"] },
      {
        title: "Cloud and practices",
        items: [
          "AWS (SQS, SNS, EC2/ECS, S3)",
          "GCP",
          "OpenShift",
          "Docker",
          "CI/CD",
          "TDD",
          "DDD",
          "Nginx",
        ],
      },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Professional journey",
    present: "Present",
    remote: "Remote",
    items: [
      {
        company: "CWI Software",
        logo: "/logos/cwi-software.jpg",
        role: "Senior Full Stack Developer",
        period: "Apr 2026 - Present",
        remote: true,
        highlights: [
          "I work on AI and geospatial projects, building a platform that uses a proprietary AI model to trace rural roads and connect rural properties in the state of Mato Grosso (MT).",
        ],
        stack: [
          "Java 21+",
          "Spring Boot 3+",
          "Python",
          "NestJS",
          "Next.js",
          "Automated testing (unit, integration and E2E)",
          "TDD",
          "DDD",
          "Clean Architecture",
          "Docker",
          "CI/CD",
          "Git",
          "GCP",
        ],
      },
      {
        company: "FL Consultoria & Assessoria Contábil",
        logo: "/logos/fl-consultoria.png",
        role: "Senior Software Consultant",
        period: "Jun 2024 - Present",
        remote: true,
        highlights: [
          "Architected and developed an accounting platform serving 500+ business clients and processing over 1 million electronic invoices (NF-e) per month.",
          "Built high-performance XML ingestion and validation pipelines integrated with SEFAZ, ensuring accuracy, fiscal compliance and scalability.",
          "Automated recurring fiscal analysis workflows used daily by 40+ internal users, reducing manual effort and operational risk.",
          "Designed a scalable, multi-tenant architecture with well-defined domains, supporting continuous growth in clients, users and invoice volume.",
        ],
        stack: [
          "Node.js",
          "NestJS",
          "React",
          "Next.js",
          "Docker",
          "CI/CD",
          "TDD",
          "DDD",
          "Nginx",
        ],
      },
      {
        company: "Sys Manager",
        logo: "/logos/sys-manager.png",
        role: "Senior Full Stack Developer",
        period: "Apr 2024 - Apr 2026",
        remote: true,
        highlights: [
          "Delivered the self-service kiosk for Grupo Equatorial, automating 6+ services and deployed in 90+ branches across MA, PA, PI and AL, with high availability and strong security.",
          "Built an application that automates critical legal processes, cutting execution time from about 60 minutes to roughly 2 minutes.",
          "Designed cloud-native architectures on GCP and OpenShift, prioritizing scalability, fault tolerance and performance in high-demand enterprise environments.",
          "Led and mentored a team of 5 developers, promoting best practices in architecture, code quality and software engineering.",
        ],
        stack: [
          "Node.js",
          "NestJS",
          "React",
          "Next.js",
          "GCP",
          "OpenShift",
          "Docker",
          "CI/CD",
          "TDD",
          "DDD",
          "Nginx",
        ],
      },
      {
        company: "Tegra",
        logo: "/logos/tegra.svg",
        logoDark: true,
        role: "Mid-Level Full Stack Developer",
        period: "Jun 2023 - Apr 2024",
        remote: true,
        highlights: [
          "Worked on 8+ high-impact projects for strategic clients such as Stix (10M+ active users), keeping around 90% of deliveries on time.",
          "Designed and implemented unit and integration testing standards for a major client, raising the technical maturity of the projects.",
          "Reduced technical debt through continuous automated testing, maintaining a minimum of 70% coverage in active projects.",
        ],
        stack: [
          "Node.js",
          "NestJS",
          "React",
          "Next.js",
          "AWS",
          "Docker",
          "Bull",
          "Clean Architecture",
        ],
      },
      {
        company: "Grupo Equatorial Energia",
        logo: "/logos/grupo-equatorial.svg",
        role: "Mid-Level IT Analyst",
        period: "May 2021 - Jun 2023",
        remote: false,
        highlights: [
          "Built an intelligent lead selection platform that grew the active customer base from 82k to over 1 million, directly impacting company revenue.",
          "Created a lead targeting solution based on geospatial data, increasing campaign effectiveness.",
          "Delivered a sales management system that centralized KPIs and automated management reporting.",
        ],
        stack: ["Node.js", "React", "Python", "Geospatial data", "Automation"],
      },
      {
        company: "Vale",
        logo: "/logos/vale.svg",
        role: "Software Engineering Intern",
        period: "Mar 2020 - May 2021",
        remote: true,
        highlights: [
          "Developed an application used by 1,800+ employees that automated mandatory safety documents for high-risk work, reducing a 3-4 hour process to seconds.",
          "Built KPI dashboards in Power BI and performed data analysis with Python and Pandas to support decisions.",
        ],
        stack: ["C#", ".NET Core", "Python", "Pandas", "Power BI"],
      },
      {
        company: "Grupo Magnólia",
        logo: "/logos/grupo-magnolia.svg",
        role: "IT Intern",
        period: "Aug 2018 - Feb 2020",
        remote: false,
        highlights: [
          "Built a voucher and coupon management system for gas subsidy programs, automating operational flows.",
          "Supported and maintained IT infrastructure, ensuring system stability and business continuity.",
        ],
        stack: ["PHP", "Git", "Infrastructure"],
      },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: "In production",
    subtitle: "Applications that are live.",
    comingSoon: "Coming soon",
    visit: "Visit project",
    repository: "View repository",
    previousPage: "Previous page",
    nextPage: "Next page",
    pageStatus: "Page {page} of {pages}",
    items: [
      {
        name: "NextStage",
        description:
          "Website with AI-generated product review articles, with tracking of offers and prices, comparisons and deal highlights.",
        stack: ["Next.js", "NestJS", "PostgreSQL", "Redis", "TypeORM"],
        url: "https://nextstage.tech",
      },
      {
        name: "Prontuário",
        description:
          "Dental records for clinics, with patients, appointments and procedures.",
        stack: ["Next.js", "NestJS", "PostgreSQL", "TypeORM"],
        url: "https://prontuario.nextstage.tech",
      },
      {
        name: "Personalize-se",
        description:
          "A custom products store in São Luís, with made-to-order gifts such as mugs and shirts.",
        stack: ["Next.js", "React"],
        url: "https://personalize-se.nextstage.tech",
      },
      {
        name: "Crash Game",
        description:
          "A multiplayer crash game: bets before the round, a live multiplier and cash out before the crash.",
        stack: ["React", "NestJS", "PostgreSQL", "RabbitMQ", "Socket.IO"],
        url: "https://crash.nextstage.tech",
      },
      {
        name: "Ponto a Ponto",
        description:
          "Turns any image into a cross-stitch chart, with DMC thread colors, stitch-by-stitch editing and PDF or PNG export.",
        stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
        url: "https://ponto-a-ponto.nextstage.tech",
      },
      {
        name: "BoletoZap",
        description:
          "Automation that monitors bill emails (Gmail and Outlook) and sends the attachments or alerts to WhatsApp. Runs on a local server, with no public access.",
        stack: ["Node.js", "Baileys", "Gmail API", "IMAP", "node-cron"],
        repoUrl: "https://github.com/victorhsalves/boleto-zap",
      },
      {
        name: "Landing Page NextStage",
        description:
          "Landing page offering paid traffic, software development and digital marketing services.",
        stack: ["Next.js", "React"],
        url: "https://lp.nextstage.tech",
      },
      {
        name: "Vigilante 2026",
        description:
          "Arcade car combat with mounted weapons and a sound wall that boosts your vehicle. Windows build available in the releases.",
        stack: ["Unity", "C#", "Netcode for GameObjects", "Unity Lobby"],
        repoUrl: "https://github.com/victorhsalves/vigilante-2026-build",
      },
    ],
  },
  credentials: {
    education: {
      title: "Education",
      school: "Universidade Estadual do Maranhão (UEMA)",
      degree: "B.Eng. in Computer Engineering",
      period: "2016 - 2021",
    },
    languages: {
      title: "Languages",
      items: [
        { name: "Portuguese", level: "Native" },
        { name: "English", level: "Upper-intermediate" },
        { name: "Spanish", level: "Basic" },
      ],
    },
    certifications: {
      title: "Publications and certifications",
      publication:
        "Academic publication: Epilepsy Detection Using Artificial Neural Networks",
      items: [
        "NestJS Zero to Hero (Udemy)",
        "Algorithms Masterclass (Udemy)",
        "Advanced C# OOP (Udemy)",
        "Data Science & Extraction (Udemy)",
      ],
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Shall we build something solid?",
    subtitle:
      "Open to conversations about architecture, technical leadership and new engineering challenges.",
    whatsapp: "WhatsApp",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    downloadCv: "Download resume",
    copyEmail: "Copy email",
    copiedEmail: "Email copied",
    opensNewTab: "Opens in a new tab",
    cvFile: "/cv/victor-hugo-cv-en.pdf",
  },
  footer: {
    rights: "All rights reserved.",
  },
};
