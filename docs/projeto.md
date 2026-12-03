# Projeto

- nome: landing-page-vh
- descricao: Landing page profissional de Victor Hugo Silva Alves, desenvolvedor full stack sênior. Apresenta experiência, competências e, no futuro, links para projetos em produção. Tema escuro, com cenas 3D em Three.js.
- frontend: react
- fila: false
- portas:
  - api: nenhuma (o projeto não tem API)
  - web: nenhuma (React é publicado como arquivos estáticos servidos pelo nginx do host, em `docs/framework/12-deploy.md`)

## Escopo da variante

Landing page sem API, banco nem fila. Por isso o monorepo tem só `apps/web`, sem `apps/api`, `packages/contracts`, Postgres, Prisma, `docker-compose.prod.yml` e nginx de `/api/`. Os demais arquivos do framework (`docs/framework/`) continuam como referência e entram quando houver API.

Ponto de atenção: o `docker-compose.yml` local sobe só o `web`. O `docker/` com `init.sql` não existe, porque não há banco.

## Decisões de implementação

- `react-router` e `@tanstack/react-query` estão instalados e montados em `apps/web/src/app/` (`router.tsx` e `providers.tsx`), conforme `docs/framework/05-frontend.md` e `06-frontend-react.md`. Hoje há uma rota só (`/`) e nenhum dado remoto.
- Idioma: português (padrão do currículo) e inglês, com troca na própria página. A escolha fica no `localStorage`.
- Cenas 3D (hero e contato) são carregadas sob demanda, para o texto não esperar o Three.js. Sem WebGL, a página segue sem a cena. Com `prefers-reduced-motion`, as animações contínuas param.
- Os PDFs do currículo estão em `apps/web/public/cv/`.
- SEO da página única fica no `index.html`: título, descrição, canonical, Open Graph, JSON-LD e a verificação do Google. O domínio canônico é `https://victor-hugo.nextstage.tech`. `robots.txt` e `sitemap.xml` são gerados no build a partir desse domínio.

## Riscos aceitos

Nenhum.

## Modulos

- nome: landing
  responsabilidade: Página única com hero 3D, métricas, sobre, experiência, projetos, formação e contato, em português e inglês.
