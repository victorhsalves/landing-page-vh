import type { Dictionary } from "./types";

export const pt: Dictionary = {
  meta: {
    title: "Victor Hugo Silva Alves | Desenvolvedor Full Stack Sênior",
    description:
      "Desenvolvedor Full Stack Sênior. Arquiteturas escaláveis em Node.js, NestJS, React e cloud. Portfólio, experiência e contato.",
    htmlLang: "pt-BR",
  },
  nav: {
    items: [
      { id: "about", label: "Sobre" },
      { id: "experience", label: "Experiência" },
      { id: "projects", label: "Projetos" },
      { id: "contact", label: "Contato" },
    ],
    skipToContent: "Ir para o conteúdo",
    toggleMenu: "Abrir ou fechar o menu",
    switchLanguage: "Mudar idioma para inglês",
  },
  hero: {
    eyebrow: "Desenvolvedor Full Stack Sênior",
    titleStart: "Construo sistemas que",
    titleAccent: "escalam",
    titleEnd: "sem perder a elegância.",
    subtitle:
      "Mais de seis anos entregando plataformas de alta demanda com Node.js, NestJS, React e cloud: de totens de autoatendimento em 90+ agências a pipelines fiscais com milhões de documentos por mês.",
    primaryCta: "Ver projetos",
    contactCta: "Entrar em contato",
    secondaryCta: "Baixar currículo",
    scroll: "Role para explorar",
    availability: "Baseado no Brasil, trabalhando remoto",
  },
  metrics: {
    title: "Resultados que importam",
    items: [
      { from: 0, to: 1, suffix: "M+", label: "NF-e processadas por mês" },
      {
        from: 0,
        to: 500,
        suffix: "+",
        label: "clientes empresariais atendidos",
      },
      {
        from: 0,
        to: 90,
        suffix: "+",
        label: "agências com totem de autoatendimento",
      },
      {
        from: 60,
        to: 2,
        suffix: " min",
        label: "processo jurídico antes com 60 minutos",
      },
    ],
  },
  about: {
    eyebrow: "Sobre",
    title: "Engenharia com visão de produto",
    paragraphs: [
      "Sou engenheiro da computação e trabalho com desenvolvimento de software desde 2018. Hoje atuo como desenvolvedor full stack sênior, projetando arquiteturas cloud-native em GCP e OpenShift e liderando tecnicamente uma equipe de cinco desenvolvedores.",
      "Gosto de domínios bem definidos, testes automatizados e entregas que reduzem trabalho manual de verdade. Do processamento de XML fiscal integrado à SEFAZ a interfaces React usadas diariamente por dezenas de pessoas, o foco é o mesmo: confiabilidade, clareza e escala.",
    ],
    skills: [
      { title: "Linguagens", items: ["TypeScript", "Python", "C#", "SQL"] },
      {
        title: "Backend e dados",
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
        title: "Cloud e práticas",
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
    eyebrow: "Experiência",
    title: "Trajetória profissional",
    present: "Presente",
    remote: "Remoto",
    items: [
      {
        company: "CWI Software",
        logo: "/logos/cwi-software.jpg",
        role: "Desenvolvedor Full Stack Sênior",
        period: "Abr 2026 - Presente",
        remote: true,
        highlights: [
          "Participo de projetos de IA e georeferenciamento, construindo uma plataforma que utiliza um modelo próprio de IA para traçar estradas rurais e conectar propriedades rurais do estado do MT.",
        ],
        stack: [
          "Java 21+",
          "Spring Boot 3+",
          "Python",
          "NestJS",
          "Next.js",
          "Testes automatizados (unitários, integração e E2E)",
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
        role: "Consultor de Software Sênior",
        period: "Jun 2024 - Presente",
        remote: true,
        highlights: [
          "Projetei e desenvolvi uma plataforma contábil que atende mais de 500 clientes empresariais e processa mais de 1 milhão de notas fiscais eletrônicas (NF-e) por mês.",
          "Implementei pipelines de ingestão e validação de XML de alto desempenho, integrados à SEFAZ, garantindo acurácia, conformidade fiscal e escalabilidade.",
          "Automatizei fluxos recorrentes de análise fiscal, utilizados diariamente por mais de 40 usuários internos, reduzindo o trabalho manual e o risco operacional.",
          "Projetei uma arquitetura escalável e multi-tenant, com domínios bem definidos, suportando o crescimento contínuo de clientes, usuários e volume de notas.",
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
        role: "Desenvolvedor Full Stack Sênior",
        period: "Abr 2024 - Abr 2026",
        remote: true,
        highlights: [
          "Entreguei o Totem de autoatendimento do Grupo Equatorial, automatizando 6+ serviços e implantado em 90+ agências nos estados do MA, PA, PI e AL, com alta disponibilidade e segurança.",
          "Entreguei uma aplicação que automatiza processos jurídicos críticos, reduzindo o tempo de execução de cerca de 60 minutos para aproximadamente 2 minutos.",
          "Projetei arquiteturas cloud-native em GCP e OpenShift, priorizando escalabilidade, tolerância a falhas e desempenho em ambientes corporativos de alta demanda.",
          "Atuei na liderança técnica e mentoria de uma equipe com 5 desenvolvedores, promovendo boas práticas de arquitetura, qualidade de código e engenharia de software.",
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
        role: "Desenvolvedor Full Stack Pleno",
        period: "Jun 2023 - Abr 2024",
        remote: true,
        highlights: [
          "Atuei em 8+ projetos de alto impacto para clientes estratégicos como a Stix (10M+ usuários ativos), mantendo cerca de 90% de entregas dentro do prazo.",
          "Projetei e implementei padrões de testes unitários e de integração para um grande cliente, elevando a maturidade técnica dos projetos.",
          "Reduzi o débito técnico com testes automatizados contínuos, mantendo cobertura mínima de 70% nos projetos ativos.",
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
        role: "Analista de TI Pleno",
        period: "Mai 2021 - Jun 2023",
        remote: false,
        highlights: [
          "Desenvolvi uma plataforma inteligente de seleção de leads que ampliou a base de clientes ativos de 82 mil para mais de 1 milhão, impactando diretamente a receita.",
          "Criei uma solução de direcionamento de leads baseada em dados geoespaciais, aumentando a efetividade das campanhas.",
          "Entreguei um sistema de gestão de vendas que centralizou KPIs e automatizou relatórios gerenciais.",
        ],
        stack: [
          "Node.js",
          "React",
          "Python",
          "Dados geoespaciais",
          "Automação",
        ],
      },
      {
        company: "Vale",
        logo: "/logos/vale.svg",
        role: "Estagiário de Desenvolvimento",
        period: "Mar 2020 - Mai 2021",
        remote: true,
        highlights: [
          "Desenvolvi uma aplicação usada por 1.800+ funcionários que automatizou a geração de documentos obrigatórios para trabalhos de risco, reduzindo de 3-4 horas para segundos.",
          "Criei dashboards de indicadores em Power BI e análises de dados com Python e Pandas para apoiar decisões.",
        ],
        stack: ["C#", ".NET Core", "Python", "Pandas", "Power BI"],
      },
      {
        company: "Grupo Magnólia",
        logo: "/logos/grupo-magnolia.svg",
        role: "Estagiário de TI",
        period: "Ago 2018 - Fev 2020",
        remote: false,
        highlights: [
          "Desenvolvi uma aplicação para geração e gestão de cupons de vale-gás, automatizando processos operacionais.",
          "Atuei no suporte e manutenção da infraestrutura de TI, garantindo estabilidade e continuidade das operações.",
        ],
        stack: ["PHP", "Git", "Infraestrutura"],
      },
    ],
  },
  projects: {
    eyebrow: "Projetos",
    title: "Em produção",
    subtitle: "Aplicações que estão no ar.",
    comingSoon: "Em breve",
    visit: "Visitar projeto",
    repository: "Ver repositório",
    previousPage: "Página anterior",
    nextPage: "Próxima página",
    pageStatus: "Página {page} de {pages}",
    items: [
      {
        name: "NextStage",
        description:
          "Site de artigos de review de produtos gerados por IA, com acompanhamento de ofertas e preços, comparativos e destaques de oportunidades.",
        stack: ["Next.js", "NestJS", "PostgreSQL", "Redis", "TypeORM"],
        url: "https://nextstage.tech",
      },
      {
        name: "Prontuário",
        description:
          "Prontuário odontológico para clínicas, com pacientes, agendamentos e procedimentos.",
        stack: ["Next.js", "NestJS", "PostgreSQL", "TypeORM"],
        url: "https://prontuario.nextstage.tech",
      },
      {
        name: "Personalize-se",
        description:
          "Loja de produtos personalizados em São Luís, com presentes feitos sob medida, como canecas e camisas.",
        stack: ["Next.js", "React"],
        url: "https://personalize-se.nextstage.tech",
      },
      {
        name: "Crash Game",
        description:
          "Jogo multiplayer de crash: apostas antes da rodada, multiplicador em tempo real e cash out antes do crash.",
        stack: ["React", "NestJS", "PostgreSQL", "RabbitMQ", "Socket.IO"],
        url: "https://crash.nextstage.tech",
      },
      {
        name: "Ponto a Ponto",
        description:
          "Gera gráficos de ponto-cruz a partir de uma imagem, com cores de linha DMC, edição ponto a ponto e exportação em PDF ou PNG.",
        stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
        url: "https://ponto-a-ponto.nextstage.tech",
      },
      {
        name: "BoletoZap",
        description:
          "Automação que monitora e-mails de boletos (Gmail e Outlook) e envia os anexos ou alertas para o WhatsApp. Roda em servidor local, sem acesso público.",
        stack: ["Node.js", "Baileys", "Gmail API", "IMAP", "node-cron"],
        repoUrl: "https://github.com/victorhsalves/boleto-zap",
      },
      {
        name: "Landing Page NextStage",
        description:
          "Landing page para oferecer serviços de tráfego pago, desenvolvimento de software e marketing digital.",
        stack: ["Next.js", "React"],
        url: "https://lp.nextstage.tech",
      },
      {
        name: "Vigilante 2026",
        description:
          "Combate arcade entre carros, com armas montadas e um paredão de som que aumenta o poder do veículo. Build para Windows disponível nas releases.",
        stack: ["Unity", "C#", "Netcode for GameObjects", "Unity Lobby"],
        repoUrl: "https://github.com/victorhsalves/vigilante-2026-build",
      },
    ],
  },
  credentials: {
    education: {
      title: "Formação",
      school: "Universidade Estadual do Maranhão (UEMA)",
      degree: "Bacharel em Engenharia da Computação",
      period: "2016 - 2021",
    },
    languages: {
      title: "Idiomas",
      items: [
        { name: "Português", level: "Nativo" },
        { name: "Inglês", level: "Intermediário avançado" },
        { name: "Espanhol", level: "Básico" },
      ],
    },
    certifications: {
      title: "Publicações e certificações",
      publication:
        "Publicação acadêmica: Epilepsy Detection Using Artificial Neural Networks",
      items: [
        "NestJS Zero to Hero (Udemy)",
        "Algorithms Masterclass (Udemy)",
        "Advanced C# OOP (Udemy)",
        "Data Science & Extraction (Udemy)",
      ],
    },
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos construir algo sólido?",
    subtitle:
      "Aberto a conversas sobre arquitetura, liderança técnica e novos desafios de engenharia.",
    whatsapp: "WhatsApp",
    email: "E-mail",
    linkedin: "LinkedIn",
    github: "GitHub",
    downloadCv: "Baixar currículo",
    copyEmail: "Copiar e-mail",
    copiedEmail: "E-mail copiado",
    opensNewTab: "Abre em uma nova aba",
    cvFile: "/cv/victor-hugo-cv-pt-br.pdf",
  },
  footer: {
    rights: "Todos os direitos reservados.",
  },
};
