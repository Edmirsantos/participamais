# Arquitetura

O Participa+ usa Next.js App Router e separa composição de rotas, apresentação, regras de negócio e infraestrutura.

```text
src/app             rotas, layouts e endpoints HTTP
src/components      design system e componentes transversais
src/features        módulos de domínio autocontidos
src/lib             adaptadores Firebase, LiveKit e dados de demonstração
src/services        abstrações de persistência partilhadas
src/types           contratos de domínio
src/utils           funções puras
functions           processamento assíncrono Firebase Functions
e2e                 fluxos Playwright
```

Cada feature expõe tipos, schemas Zod, componentes, hooks e serviços. As páginas são componentes de servidor por padrão; mapa, player, editor e fluxos com estado são fronteiras de cliente isoladas. O modo de demonstração lê dados estáveis de `src/lib/demo-data.ts`. Ao ligar os emuladores, os serviços em `features/*/services` usam os mesmos contratos.

## Fluxos de dados

Inputs são validados no cliente para feedback imediato e novamente em API Routes antes da persistência. O Firebase Admin verifica tokens nos endpoints privados; Firestore Rules constituem a última barreira de autorização. Operações assíncronas usam documentos de fila e funções idempotentes.

Gravações LiveKit são registadas em `recordings`; uma função marca o trabalho para Cloud Run/FFmpeg, que produz HLS e atualiza `recordingUrl`. O repositório inclui o contrato, mas a imagem Cloud Run e credenciais LiveKit dependem da infraestrutura do ambiente.
