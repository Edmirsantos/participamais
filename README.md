# Participa+

Plataforma cívica gratuita para São Tomé e Príncipe. Organiza problemas reportados pelas comunidades, mapeia organizações, promove consultas e eventos, divulga ciência e acompanha projetos de impacto. Não contém pagamentos, bolsas ou subsídios.

## Stack

- Next.js 15 App Router, React 19 e TypeScript estrito
- Tailwind CSS, componentes shadcn/Radix e Framer Motion
- Firebase Authentication, Firestore, Storage, Functions e Emulator Suite
- React Leaflet com OpenStreetMap
- LiveKit, Video.js e contrato de transcodificação FFmpeg/HLS
- TipTap para edição editorial
- Vitest, Testing Library, MSW, Firebase Rules Unit Testing e Playwright

## Arranque local

Pré-requisitos: Node.js 20+, npm 10+, Java 11+ para os emuladores e Firebase CLI (incluída nas dependências).

```bash
cp .env.example .env.local
npm install
npm run emulators
```

Noutro terminal:

```bash
npm run dev
```

A aplicação abre em `http://localhost:3000` e a UI dos emuladores em `http://localhost:4000`. O modo de demonstração apresenta todas as rotas sem dados externos. Defina `AUTH_ENFORCEMENT=enabled` para obrigar sessão nas rotas `/dashboard`.

## Variáveis

Copie `.env.example`. Para desenvolvimento com emuladores, os valores `demo-*` são suficientes. Em produção configure as credenciais públicas Firebase, credenciais do Admin SDK no ambiente do servidor, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` e `NEXT_PUBLIC_LIVEKIT_URL`.

Nunca exponha `FIREBASE_PRIVATE_KEY` ou `LIVEKIT_API_SECRET` com prefixo `NEXT_PUBLIC_`.

## Comandos

```bash
npm run dev           # servidor Next.js
npm run emulators     # Auth, Firestore, Storage, Functions e Emulator UI
npm run typecheck     # TypeScript estrito
npm run lint          # ESLint
npm test              # unitários/integração e cobertura do núcleo
npm run test:rules    # regras, executado dentro do emulador
npm run test:e2e      # Playwright desktop e mobile
npm run build         # build de produção
```

Para validar regras isoladamente:

```bash
npx firebase emulators:exec --only firestore "npm run test:rules"
```

## Arquitetura e documentação

- [ARCHITECTURE.md](./ARCHITECTURE.md): fronteiras, dados e processamento assíncrono.
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md): cores, tipografia, espaçamento e estados.
- [COMPONENTS.md](./COMPONENTS.md): componentes e padrões de interação.
- `firestore.rules` e `storage.rules`: autorização por papel e propriedade.
- `functions/src/index.ts`: notificações, certificados e filas de processamento.

As páginas são Server Components por padrão. Mapa, player, editor e controlos interativos são fronteiras cliente. Os dados de demonstração vivem em `src/lib/demo-data.ts`; repositórios Firebase vivem por feature em `src/features/*/services`.

## Streaming e gravação

O endpoint `/api/livekit/token` emite tokens de espectador. O LiveKit Egress deve criar um documento em `recordings`; a Function marca a gravação para o pipeline `cloud-run-ffmpeg-hls`. A imagem Cloud Run deve executar FFmpeg, publicar playlists/segmentos no Storage e atualizar a sessão com `recordingUrl`. Esse serviço exige a infraestrutura e credenciais do ambiente e não é simulado por código cliente.

## Segurança

Inputs são validados com Zod no cliente e no servidor. APIs privadas devem verificar Firebase ID tokens e papéis; regras Firestore e Storage aplicam propriedade e menor privilégio. O modo de demonstração mantém endpoints mutáveis sem persistência. Ative a verificação obrigatória antes de produção.

## CI/CD

`.github/workflows/ci.yml` executa lint, type-check, cobertura, build das Functions, build Next.js e Playwright. O deploy Vercel em `main` usa `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` nos GitHub Secrets.

## Contribuir

Crie uma branch curta, mantenha alterações dentro da feature responsável, adicione testes proporcionais ao risco e execute `npm run lint`, `npm run typecheck` e `npm test`. O hook Husky aplica ESLint e Prettier aos ficheiros alterados.
