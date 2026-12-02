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
        company: "Sys Manager",
        role: "Desenvolvedor Full Stack Sênior",
        period: "Abr 2024 - Presente",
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
        company: "FL Consultoria & Assessoria Contábil",
        role: "Consultor de Software Sênior",
        period: "Jun 2024 - Presente",
        remote: false,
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
        company: "Tegra",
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
    subtitle:
      "Aplicações que estão no ar.",
    comingSoon: "Em breve",
    visit: "Visitar projeto",
    items: [
      {
        name: "Projeto em produção",
        description:
          "Espaço reservado para o primeiro projeto publicado, com descrição, stack e link de acesso.",
        stack: ["TypeScript", "NestJS", "React"],
      },
      {
        name: "Projeto em produção",
        description:
          "Espaço reservado para o próximo projeto, com o mesmo formato e destaque visual.",
        stack: ["Node.js", "PostgreSQL", "Docker"],
      },
      {
        name: "Projeto em produção",
        description:
          "Espaço reservado para novos lançamentos. Basta preencher os dados e o link.",
        stack: ["Next.js", "Redis", "CI/CD"],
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
