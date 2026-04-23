# GV Academy

Plataforma de ensino do Grupo Velas destinada a promover o ensino de Inteligência Artificial e como utilizá-la no contexto cotidiano de trabalho. Minicurso interno **"IA & Claude"** — 12 módulos e 48 episódios, com podcasts em áudio e PDFs de apoio.

Aplica o design system oficial do Grupo Velas (skill `frontend-velas`): fundo preto com blobs animados, glassmorphism, tipografia Inter e azul institucional `#0056a4`.

---

## Status atual

| Item | Situação |
| --- | --- |
| Submetido por | João Paulo Azevedo — `jpazevedomoreiraa@grupovelas.com.br` |
| Analista responsável | **Ernandes Lima** |
| Fase | **Em análise** |
| Timestamp de submissão | `2026-04-22T20:19:37Z` (UTC) · `2026-04-22 17:19:37` (America/Sao_Paulo) |

---

## O que já foi feito

### 1. Base do projeto
- Next.js 14 (App Router) + React 18 + TypeScript em modo estrito.
- Tailwind CSS 3.4 com tokens do Grupo Velas (azul `#0056a4`, radius 28/12/8, animações `pulseBlob`/`lightSweep`/`fadeUp`).
- `lucide-react` para ícones, `clsx` para classes condicionais.

### 2. Design system Velas aplicado
- Fundo `mesh-bg` com três blobs animados + radial vignette em `components/MeshBackground.tsx`.
- Classes utilitárias em `app/globals.css`: `.glass`, `.glass-subtle`, `.glass-strong`, `.btn-velas` (com varredura de luz `::after`), `.btn-ghost`, `.btn-success`, `.label-xs`, `.info-box`, `.module-chip`, scrollbar customizada.
- Tipografia Inter importada no layout raiz.

### 3. Estrutura do curso modelada
- `lib/course-data.ts` é a fonte única da verdade.
- **12 módulos**, numeração **global 1–48** para episódios.
- Cada episódio tem: `slug`, `number`, `title`, `topics[]`, `podcastUrl?`, `pdfUrl?`, `durationMin?`.
- Helpers `findEpisode`, `flatEpisodes`, `neighbors`, `firstEpisode` para navegação.

### 4. UI completa no padrão de plataformas renomadas
- `Sidebar.tsx` — acordeão dos 12 módulos com barra de progresso geral, contador `X/Y` por módulo, chips numerados, ícones de status (✓ concluído · ▶ em reprodução · ○ pendente) e saudação personalizada.
- `TopBar.tsx` — breadcrumb `Módulo X · Ep. Y — Título`.
- `LessonHeader.tsx`, `TopicsCard.tsx`, `ResourceCard.tsx` (áudio/PDF), `LessonFooter.tsx` (anterior/concluir/próximo).
- Página dinâmica `app/modulo/[moduloSlug]/[epSlug]/page.tsx` com `generateStaticParams` para todos os 48 episódios e `generateMetadata` por aula.
- Página 404 estilizada e placeholder do painel admin (`/admin`).

### 5. Progresso reativo do aluno
- Contexto React em `lib/progress.tsx` com persistência em `localStorage` (`gv-academy.progress.v1`) e sincronização entre abas via evento `storage`.
- Provedor global em `app/providers.tsx` wrappado no `app/layout.tsx`.
- Sidebar consome o contexto e se atualiza em tempo real conforme o aluno marca episódios como concluídos.
- Rodapé da aula (`LessonFooter`) escreve no contexto via `toggle(id)` e também marca automaticamente o episódio atual como concluído quando o aluno clica em **Próximo**.

### 6. Conteúdo dos episódios (parcial)
- 48 links Google Drive recebidos e validados:
  - 12 seções = 12 módulos ✅
  - Contagem por seção bate com `episodes.length` de cada módulo ✅
  - Todos os 48 IDs do Google Drive são únicos (zero duplicatas) ✅
- **Ainda não aplicados ao `lib/course-data.ts`** — aguardando definição se são áudio (`podcastUrl`) ou PDF (`pdfUrl`), já que cada episódio tem ambos os campos.

---

## Como rodar em dev

```bash
cd "/Users/grupovelas/Documents/Claude/Projects/GV_Academy"
npm install
npm run dev
```

Abre em `http://localhost:3000` e redireciona para o primeiro episódio.

## Como gerar build estático

```bash
npm run build
npm start
```

Todas as 48 páginas de aula são pré-renderizadas em build time via `generateStaticParams`.

---

## Estrutura de pastas

```
app/
  layout.tsx                 RootLayout + mesh-bg + Providers
  providers.tsx              Wrapper client-side com ProgressProvider
  globals.css                Tokens e classes utilitárias do design system Velas
  page.tsx                   Redireciona para o 1º episódio
  not-found.tsx              Tela 404 no padrão Velas
  admin/page.tsx             Placeholder do painel admin
  modulo/[moduloSlug]/[epSlug]/page.tsx
                             Página dinâmica de aula (SSG)

components/
  MeshBackground.tsx         Blobs animados do design system
  Sidebar.tsx                Acordeão de módulos + progresso (reativo)
  TopBar.tsx                 Breadcrumb + link do admin
  LessonHeader.tsx           Título e subtítulo da aula
  TopicsCard.tsx             Card "Tópicos abordados"
  ResourceCard.tsx           Cards de Áudio e PDF
  LessonFooter.tsx           Botões de concluir / próximo / anterior

lib/
  course-data.ts             Fonte única da estrutura do curso
  progress.tsx               Contexto de progresso do aluno (localStorage)

tailwind.config.ts           Tokens Velas
```

---

## Preenchendo os links dos conteúdos

Edite `lib/course-data.ts` e preencha `podcastUrl` e/ou `pdfUrl` em cada episódio. Os cards já exibem o estado "em breve" até que os links sejam adicionados.

```ts
{
  number: 1,
  slug: 'o-que-e-inteligencia-artificial',
  title: 'O que é Inteligência Artificial?',
  topics: [...],
  podcastUrl: 'https://drive.google.com/uc?export=download&id=<ID>',
  pdfUrl: 'https://drive.google.com/uc?export=download&id=<ID>'
}
```

---

## Design System

Todas as cores, radius, sombras e animações estão tokenizados em `tailwind.config.ts` e `app/globals.css`, seguindo a skill `frontend-velas`. Para criar novas telas, use:

- `bg-ink-base` / `bg-ink-dark`
- `text-velas`, `bg-velas/15`, `shadow-velas`
- `.glass`, `.glass-subtle`, `.glass-strong`
- `.btn-velas`, `.btn-ghost`, `.btn-success`
- `.label-xs`, `.info-box`

---

## Próximos passos — PONTO DE PARTIDA DA CONTINUIDADE

> **Antes de escrever qualquer linha de backend**, a integração com o **GP Connect** (SSO corporativo do Grupo Velas) precisa ser destravada. O time que construiu o GP Connect deve responder as três perguntas abaixo antes do próximo ciclo de desenvolvimento.

### Perguntas bloqueantes para o time do GP Connect

1. **Quais campos existem no payload do JWT?**
   Precisamos saber exatamente o que vem no token (ex.: `email`, `nome`, `cargo`, `id`, `departamento`, `matricula`, `exp`, `iat`, `iss`, `aud`). Essa lista define o schema do nosso modelo de `User` e o que podemos exibir/armazenar no GV Academy.

2. **Qual é o algoritmo de assinatura do JWT?**
   - `HS256` (HMAC com secret compartilhado) → precisamos do *secret* seguro.
   - `RS256` (assinatura assimétrica) → precisamos da *chave pública* ou do endpoint JWKS.
   - Outro (`ES256`, `EdDSA`…)? Confirmar.

3. **Como o GV Academy obtém o material de verificação?**
   - Se **HS256**: qual o canal para receber o secret com segurança (cofre, Vault, 1Password, variável de ambiente via CI)?
   - Se **RS256**: qual a URL do endpoint JWKS (ex.: `https://gpconnect.grupovelas.com.br/.well-known/jwks.json`) ou qual o arquivo de chave pública (`.pem`) e por onde ele é rotacionado?

### Desdobramentos imediatos após as respostas

Com as três respostas em mãos, o trabalho já está claro:

- [ ] Criar `lib/auth.ts` com a função `verifyGPConnectToken(token)` usando `jose` (recomendado) ou `jsonwebtoken`.
- [ ] Criar o middleware `middleware.ts` que lê o cookie/header de SSO, valida o JWT e popula o `request.user`.
- [ ] Expor o contexto de usuário no frontend (substituindo o `userFirstName` hardcoded na `Sidebar`).
- [ ] Persistir o progresso do aluno no **Postgres** do Grupo Velas (hoje ele está em `localStorage`), chaveado pelo `id` do JWT.
- [ ] Fechar a rota `/admin` atrás de um claim/cargo específico.
- [ ] Aplicar os 48 links do Google Drive nos campos `podcastUrl` ou `pdfUrl` (conforme retorno do João Paulo Azevedo sobre o tipo de conteúdo).

### Backlog técnico subsequente

- Painel admin para administradores do programa (matrícula, progresso por turma, completion rate).
- Trilha alternativa por cargo (ex.: rotas customizadas para Marketing, Vendas, Tech).
- Certificado ao final do curso (PDF gerado no build do projeto final).
- Observabilidade: ingestão de eventos de progresso para o Grafana do Grupo Velas.

---

## Governança

| Papel | Responsável |
| --- | --- |
| Submissão | João Paulo Azevedo |
| Análise | Ernandes Lima |
| Design System | skill `frontend-velas` (Grupo Velas) |
| Hospedagem | (a definir após análise) |
| Autenticação | **GP Connect (SSO)** — integração pendente das respostas acima |

---

_Documento gerado automaticamente pela esteira do GV Academy — última atualização: 2026-04-22._
