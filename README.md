# VR Cloud · Account UI

Interface web da **conta VR Cloud** para login, registro, recuperação de acesso e fluxos OAuth em preparação para integração com identidade e autorização públicas (`id.vrcloud.app` · `oauth.vrcloud.app`).

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

Repositório: [github.com/VRAutomatize/vrid-ui](https://github.com/VRAutomatize/vrid-ui)

---

## Por que existe

Este app concentra a experiência **pré-wire** das credenciais e do consentimento OAuth: validação client-side, redirecionamentos seguros (`return_to`), tema claro/escuro persistente localmente e texto de marca alinhado a **VR Cloud** (sem expor infra interna na superfície).

O envio definitivo aos fluxos browser do motor de identidade é uma etapa seguinte quando o backend e os hosts estiverem fechados com o mesmo contrato operacional.

---

## Stack

| Camada | Tecnologia |
|--------|-------------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| Ícones | Lucide React |
| E2E | Playwright |

---

## Começar

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abre [`http://localhost:3000`](http://localhost:3000); a raiz redireciona para `/login`.

---

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor em modo produção (após `build`) |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright (`e2e/`) |

Para E2E, o primeiro arranque sobe um `next dev` na porta **3000** (configuração em `playwright.config.ts`). Se já tiver um dev rodando aí:

```bash
PLAYWRIGHT_SKIP_WEBSERVER=1 npm run test:e2e
```

Antes da primeira rodada do Playwright em CI ou ambiente limpo:

```bash
npx playwright install chromium
```

---

## Variáveis de ambiente

Copiar de [`.env.example`](.env.example) para `.env.local`. Todas as chaves públicas começam por `NEXT_PUBLIC_`.

| Variável | Finalidade |
|----------|-------------|
| `NEXT_PUBLIC_ACCOUNT_UI_URL` | URL oficial deste Account UI (allowlist / cabeçalhos) |
| `NEXT_PUBLIC_KRATOS_URL` | Base pública da identidade (referência aos fluxos self-service no UI) |
| `NEXT_PUBLIC_HYDRA_URL` | Base pública OAuth |
| `NEXT_PUBLIC_TRUSTED_APP_ORIGINS` | Lista de origens confiáveis para `return_to` (consultar `safe-redirect`) |
| `NEXT_PUBLIC_GOOGLE_LOGIN_ENABLED` | `true` para ativar o botão «Continuar com Google» quando houver também URL válida |
| `NEXT_PUBLIC_GOOGLE_LOGIN_URL` | URL inicial do fluxo Google (infra a confirmar antes de usar em produção) |

Nunca colocar segredos de servidor nem chaves administrativas no front-end.

---

## Estrutura (resumo)

```
src/app/          Rotas App Router (login, registro, recuperação, verificação, OAuth, erro, preferências)
src/components/   Providers, tema, shell de auth (`AuthShell`, `AuthCard`, inputs, mensagens)
src/hooks/        Ex.: ciclo stub de submit de credenciais (`useCredentialSubmitPhase`)
src/lib/          Redirect seguro, integrações públicas declaradas (Kratos/Hydra), cópias e utilitários
e2e/              Smoke público sobre rotas visíveis
```

---

## Marca e acessibilidade

- Copy orientada a **VR Cloud**, e-mail neutro na UI principal.
- `InfoTooltip`: painel em portal para evitar clipping; suporte parcial a hover fino em desktop.
- Testes rápidos de regressão nas rotas de conta em Playwright (`e2e/auth-smoke.spec.ts`).

---

## Licença e organização

Mantido por **VRAutomatize** · projeto privado até definição de licença pública explícita.

---

*Construído para evoluir até integração browser real mantendo rollout seguro por feature flags.*
