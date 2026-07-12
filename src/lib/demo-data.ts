import type {
  Article,
  CivicEvent,
  CommunityProblem,
  DashboardMetric,
  ImpactProject,
  LiveSession,
  Organization,
  PublicConsultation,
  Survey
} from "@/types/domain";

const image = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=82`;

export const demoProblems: CommunityProblem[] = [
  {
    id: "agua-neves",
    title: "Interrupções frequentes no abastecimento de água em Neves",
    description:
      "Moradores de três bairros passam vários dias por semana sem água canalizada. A situação afeta sobretudo famílias com crianças e pessoas idosas.",
    category: "Água e saneamento",
    district: "Lembá",
    locality: "Neves",
    coordinates: { latitude: 0.3581, longitude: 6.5525 },
    imageUrls: [image("photo-1541544741938-0af808871cc0")],
    status: "in_debate",
    supportersCount: 184,
    commentsCount: 27,
    createdBy: "user-ana",
    authorName: "Ana da Costa",
    createdAt: "2026-07-04T10:20:00.000Z",
    relatedEventIds: ["seminario-agua"],
    relatedProjectIds: ["agua-segura"]
  },
  {
    id: "ponte-cantagalo",
    title: "Passagem pedonal insegura junto à escola de Santana",
    description:
      "A ponte usada diariamente por estudantes tem proteção lateral danificada e iluminação insuficiente ao final do dia.",
    category: "Infraestrutura",
    district: "Cantagalo",
    locality: "Santana",
    coordinates: { latitude: 0.258, longitude: 6.741 },
    imageUrls: [image("photo-1500530855697-b586d89ba3ee")],
    status: "open",
    supportersCount: 96,
    commentsCount: 14,
    createdBy: "user-joao",
    authorName: "João Quaresma",
    createdAt: "2026-07-08T08:05:00.000Z",
    relatedEventIds: [],
    relatedProjectIds: []
  },
  {
    id: "residuos-trindade",
    title: "Acumulação de resíduos no mercado de Trindade",
    description:
      "Os pontos de recolha existentes não respondem ao volume diário do mercado, provocando odores e atraindo insetos.",
    category: "Ambiente",
    district: "Mé-Zóchi",
    locality: "Trindade",
    coordinates: { latitude: 0.2962, longitude: 6.6816 },
    imageUrls: [image("photo-1532996122724-e3c354a0b15b")],
    status: "in_progress",
    supportersCount: 151,
    commentsCount: 31,
    createdBy: "user-maria",
    authorName: "Maria Lima",
    createdAt: "2026-06-28T14:40:00.000Z",
    relatedEventIds: [],
    relatedProjectIds: ["bairros-circulares"]
  },
  {
    id: "posto-caua",
    title: "Horário reduzido no posto de saúde de Angolares",
    description:
      "A comunidade solicita reforço do atendimento ao final da tarde e melhor comunicação sobre os dias de consulta.",
    category: "Saúde",
    district: "Caué",
    locality: "São João dos Angolares",
    coordinates: { latitude: 0.1333, longitude: 6.644 },
    imageUrls: [image("photo-1519494026892-80bbd2d6fd0d")],
    status: "open",
    supportersCount: 78,
    commentsCount: 9,
    createdBy: "user-helena",
    authorName: "Helena Amado",
    createdAt: "2026-07-09T16:10:00.000Z",
    relatedEventIds: ["saude-proximidade"],
    relatedProjectIds: []
  },
  {
    id: "rampa-biblioteca",
    title: "Acesso à biblioteca municipal sem rampa adequada",
    description:
      "A entrada principal tem degraus altos e impede o acesso autónomo de pessoas com mobilidade reduzida.",
    category: "Inclusão",
    district: "Água Grande",
    locality: "São Tomé",
    coordinates: { latitude: 0.3378, longitude: 6.7314 },
    imageUrls: [image("photo-1524758631624-e2822e304c36")],
    status: "resolved",
    supportersCount: 212,
    commentsCount: 43,
    createdBy: "user-lucas",
    authorName: "Lucas Espírito Santo",
    createdAt: "2026-05-18T09:00:00.000Z",
    relatedEventIds: [],
    relatedProjectIds: ["acesso-para-todos"]
  },
  {
    id: "internet-principe",
    title: "Acesso limitado à internet para estudantes no Príncipe",
    description:
      "Jovens de comunidades fora de Santo António têm dificuldade em acompanhar conteúdos e candidaturas online.",
    category: "Educação",
    district: "Príncipe",
    locality: "Santo António",
    coordinates: { latitude: 1.6372, longitude: 7.4178 },
    imageUrls: [image("photo-1523240795612-9a054b0db644")],
    status: "in_debate",
    supportersCount: 133,
    commentsCount: 22,
    createdBy: "user-isaura",
    authorName: "Isaura Fernandes",
    createdAt: "2026-06-19T12:30:00.000Z",
    relatedEventIds: ["educacao-digital"],
    relatedProjectIds: []
  }
];

export const demoOrganizations: Organization[] = [
  {
    id: "rede-cidada",
    name: "Rede Cidadã de São Tomé",
    acronym: "RCSTP",
    description:
      "Associação dedicada à participação comunitária, transparência local e capacitação de lideranças juvenis.",
    kind: "association",
    areas: ["Cidadania", "Juventude", "Governação"],
    district: "Água Grande",
    address: "Avenida 12 de Julho, São Tomé",
    coordinates: { latitude: 0.3365, longitude: 6.7273 },
    email: "geral@redecidada.st",
    phone: "+239 222 40 18",
    website: "https://example.org",
    verified: true
  },
  {
    id: "acao-verde",
    name: "Ação Verde STP",
    acronym: "AVSTP",
    description:
      "Organização ambiental que apoia educação climática, gestão comunitária de resíduos e proteção costeira.",
    kind: "ngo",
    areas: ["Ambiente", "Resíduos", "Clima"],
    district: "Mé-Zóchi",
    address: "Rua da Liberdade, Trindade",
    coordinates: { latitude: 0.2968, longitude: 6.6809 },
    email: "contacto@acaoverde.st",
    phone: "+239 226 14 33",
    verified: true
  },
  {
    id: "instituto-saude",
    name: "Instituto Nacional para Promoção da Saúde",
    acronym: "INPS",
    description:
      "Entidade pública focada em prevenção, literacia em saúde e aproximação dos serviços às comunidades.",
    kind: "public",
    areas: ["Saúde", "Prevenção", "Formação"],
    district: "Água Grande",
    address: "Campo de Milho, São Tomé",
    coordinates: { latitude: 0.348, longitude: 6.722 },
    email: "informacao@inps.gov.st",
    phone: "+239 222 60 00",
    verified: true
  },
  {
    id: "centro-ciencia-principe",
    name: "Centro de Ciência do Príncipe",
    acronym: "CCP",
    description:
      "Núcleo de investigação e divulgação científica ligado à biodiversidade e ao desenvolvimento sustentável.",
    kind: "academic",
    areas: ["Ciência", "Biodiversidade", "Educação"],
    district: "Príncipe",
    address: "Santo António, Região Autónoma do Príncipe",
    coordinates: { latitude: 1.638, longitude: 7.419 },
    email: "ciencia@principe.st",
    phone: "+239 225 11 90",
    website: "https://example.org",
    verified: true
  }
];

export const demoEvents: CivicEvent[] = [
  {
    id: "seminario-agua",
    title: "Água segura: soluções locais para um desafio nacional",
    summary: "Comunidades, técnicos e autoridades debatem continuidade e qualidade do abastecimento.",
    description:
      "Um encontro de trabalho para priorizar os pontos críticos de abastecimento, partilhar dados locais e definir ações com responsáveis e prazos públicos.",
    startsAt: "2026-07-24T09:00:00.000Z",
    endsAt: "2026-07-24T13:00:00.000Z",
    type: "hybrid",
    status: "upcoming",
    district: "Lembá",
    location: "Centro Comunitário de Neves + online",
    capacity: 120,
    registrationsCount: 87,
    organizationId: "rede-cidada",
    organizationName: "Rede Cidadã de São Tomé",
    relatedProblemIds: ["agua-neves"],
    streamRoomId: "seminario-agua",
    coverUrl: image("photo-1509099836639-18ba1795216d")
  },
  {
    id: "saude-proximidade",
    title: "Saúde de proximidade em comunidades rurais",
    summary: "Sessão pública sobre atendimento, prevenção e comunicação dos serviços de saúde.",
    description:
      "Painel com profissionais de saúde, líderes comunitários e cidadãos para melhorar o acesso e a informação em zonas rurais.",
    startsAt: "2026-08-02T14:00:00.000Z",
    endsAt: "2026-08-02T17:30:00.000Z",
    type: "in_person",
    status: "upcoming",
    district: "Caué",
    location: "Salão Comunitário de Angolares",
    capacity: 80,
    registrationsCount: 51,
    organizationId: "instituto-saude",
    organizationName: "Instituto Nacional para Promoção da Saúde",
    relatedProblemIds: ["posto-caua"],
    coverUrl: image("photo-1576091160399-112ba8d25d1d")
  },
  {
    id: "educacao-digital",
    title: "Educação e conectividade no Príncipe",
    summary: "Como aproximar conteúdos, equipamentos e competências digitais dos estudantes.",
    description:
      "Conferência aberta com demonstrações e apresentação de propostas para melhorar a conectividade educativa.",
    startsAt: "2026-08-12T10:00:00.000Z",
    endsAt: "2026-08-12T16:00:00.000Z",
    type: "online",
    status: "upcoming",
    district: "Príncipe",
    location: "Online no Participa+",
    capacity: 300,
    registrationsCount: 116,
    organizationId: "centro-ciencia-principe",
    organizationName: "Centro de Ciência do Príncipe",
    relatedProblemIds: ["internet-principe"],
    streamRoomId: "educacao-digital",
    coverUrl: image("photo-1523240795612-9a054b0db644")
  },
  {
    id: "cidades-inclusivas",
    title: "Cidades inclusivas: do diagnóstico à mudança",
    summary: "Boas práticas para serviços, edifícios e comunicação acessíveis.",
    description:
      "Sessão gravada que reúne pessoas com deficiência, arquitetos e decisores em torno de melhorias executáveis.",
    startsAt: "2026-06-18T09:00:00.000Z",
    endsAt: "2026-06-18T12:00:00.000Z",
    type: "hybrid",
    status: "completed",
    district: "Água Grande",
    location: "Biblioteca Nacional + online",
    capacity: 140,
    registrationsCount: 138,
    organizationId: "rede-cidada",
    organizationName: "Rede Cidadã de São Tomé",
    relatedProblemIds: ["rampa-biblioteca"],
    recordingUrl: "https://storage.googleapis.com/media-session/elephants-dream/the-wires.mp4",
    coverUrl: image("photo-1497366754035-f200968a6e72")
  }
];

export const demoStreams: LiveSession[] = [
  {
    id: "clima-comunidades",
    title: "Clima e comunidades costeiras",
    speaker: "Dra. Lúcia Pina",
    organization: "Ação Verde STP",
    status: "live",
    startsAt: "2026-07-12T17:00:00.000Z",
    viewersCount: 84,
    roomName: "clima-comunidades",
    coverUrl: image("photo-1507525428034-b723cf961d3e")
  },
  {
    id: "educacao-digital-live",
    title: "Educação e conectividade no Príncipe",
    speaker: "Painel multidisciplinar",
    organization: "Centro de Ciência do Príncipe",
    status: "scheduled",
    startsAt: "2026-08-12T10:00:00.000Z",
    viewersCount: 0,
    roomName: "educacao-digital",
    coverUrl: image("photo-1523240795612-9a054b0db644")
  },
  {
    id: "cidades-inclusivas-vod",
    title: "Cidades inclusivas: do diagnóstico à mudança",
    speaker: "Eng. Edite Carvalho",
    organization: "Rede Cidadã de São Tomé",
    status: "recorded",
    startsAt: "2026-06-18T09:00:00.000Z",
    durationMinutes: 96,
    viewersCount: 642,
    playbackUrl: "https://storage.googleapis.com/media-session/elephants-dream/the-wires.mp4",
    coverUrl: image("photo-1497366754035-f200968a6e72")
  }
];

export const demoArticles: Article[] = [
  {
    id: "art-1",
    slug: "dados-locais-decisoes-melhores",
    title: "Dados locais para decisões públicas melhores",
    excerpt:
      "Como registos comunitários simples podem revelar padrões e orientar prioridades com transparência.",
    content:
      "Ouvir a comunidade é mais do que recolher opiniões. Quando os relatos são organizados por local, tema e urgência, tornam-se uma base concreta para decidir. Em São Tomé e Príncipe, a escala do território permite aproximar dados, experiência vivida e resposta institucional.\n\nO primeiro princípio é devolver os resultados às pessoas. Um diagnóstico só gera confiança quando a comunidade consegue ver o que foi reportado, o que está em análise e quem assumiu responsabilidade pela etapa seguinte.\n\nO segundo princípio é combinar números com contexto. A contagem de relatos indica frequência; os comentários, visitas e seminários ajudam a compreender causas e possíveis soluções.",
    authorName: "Dra. Elisa Monteiro",
    category: "Ciência e sociedade",
    tags: ["dados", "participação", "governação"],
    status: "published",
    publishedAt: "2026-07-07T08:00:00.000Z",
    readingMinutes: 6,
    coverUrl: image("photo-1551288049-bebda4e38f71")
  },
  {
    id: "art-2",
    slug: "mangais-protecao-natural",
    title: "Mangais: proteção natural e património comunitário",
    excerpt: "A ciência por trás de um ecossistema essencial para a costa e para as famílias.",
    content:
      "Os mangais reduzem a energia das ondas, retêm sedimentos e criam abrigo para muitas espécies. A sua proteção é simultaneamente uma medida ambiental, económica e social.\n\nO conhecimento de pescadores e moradores deve integrar qualquer programa de monitorização, porque permite reconhecer mudanças antes de elas aparecerem em séries estatísticas formais.",
    authorName: "Manuel Paquete",
    category: "Ambiente",
    tags: ["biodiversidade", "costa", "clima"],
    status: "published",
    publishedAt: "2026-06-29T11:00:00.000Z",
    readingMinutes: 5,
    coverUrl: image("photo-1500530855697-b586d89ba3ee")
  },
  {
    id: "art-3",
    slug: "desenho-universal-servicos",
    title: "Desenho universal nos serviços do dia a dia",
    excerpt: "Acessibilidade não é um complemento: é uma forma melhor de desenhar para todas as pessoas.",
    content:
      "Rampas, contraste, linguagem clara e alternativas ao áudio beneficiam muito mais pessoas do que aquelas a quem normalmente associamos a acessibilidade.\n\nUm serviço inclusivo começa por envolver utilizadores diversos desde o diagnóstico e continua com testes regulares no contexto real.",
    authorName: "Edite Carvalho",
    category: "Inclusão",
    tags: ["acessibilidade", "serviços", "design"],
    status: "published",
    publishedAt: "2026-06-20T09:30:00.000Z",
    readingMinutes: 4,
    coverUrl: image("photo-1497366754035-f200968a6e72")
  }
];

export const demoProjects: ImpactProject[] = [
  {
    id: "agua-segura",
    title: "Água Segura em Lembá",
    summary: "Monitorização comunitária e reparação de pontos críticos da rede de abastecimento.",
    description:
      "O projeto combina registo de interrupções, inspeções técnicas e comunicação pública semanal para reduzir o tempo sem abastecimento.",
    organizationId: "rede-cidada",
    organizationName: "Rede Cidadã de São Tomé",
    district: "Lembá",
    progress: 64,
    sdgs: [6, 11, 17],
    metrics: [
      { label: "Pontos reparados", value: 8, unit: "de 12", target: 12 },
      { label: "Famílias abrangidas", value: 742, unit: "famílias", target: 1000 }
    ],
    relatedProblemIds: ["agua-neves"],
    coverUrl: image("photo-1541544741938-0af808871cc0"),
    updatedAt: "2026-07-09T08:00:00.000Z"
  },
  {
    id: "bairros-circulares",
    title: "Bairros Circulares",
    summary: "Separação de resíduos, recolha coordenada e educação ambiental em Trindade.",
    description:
      "Comerciantes, escola e serviço distrital testam um modelo local de separação e recolha com resultados publicados mensalmente.",
    organizationId: "acao-verde",
    organizationName: "Ação Verde STP",
    district: "Mé-Zóchi",
    progress: 47,
    sdgs: [11, 12, 13],
    metrics: [
      { label: "Resíduos separados", value: 2.4, unit: "toneladas", target: 6 },
      { label: "Participantes", value: 186, unit: "pessoas", target: 300 }
    ],
    relatedProblemIds: ["residuos-trindade"],
    coverUrl: image("photo-1532996122724-e3c354a0b15b"),
    updatedAt: "2026-07-10T15:00:00.000Z"
  },
  {
    id: "acesso-para-todos",
    title: "Acesso para Todos",
    summary: "Auditoria participativa e melhoria de acessibilidade em equipamentos públicos.",
    description:
      "Pessoas com diferentes necessidades avaliam edifícios e serviços, priorizando intervenções de baixo custo e alto impacto.",
    organizationId: "rede-cidada",
    organizationName: "Rede Cidadã de São Tomé",
    district: "Água Grande",
    progress: 82,
    sdgs: [10, 11, 16],
    metrics: [
      { label: "Espaços auditados", value: 19, unit: "de 24", target: 24 },
      { label: "Melhorias concluídas", value: 31, unit: "ações", target: 38 }
    ],
    relatedProblemIds: ["rampa-biblioteca"],
    coverUrl: image("photo-1497366754035-f200968a6e72"),
    updatedAt: "2026-07-02T10:00:00.000Z"
  }
];

export const demoConsultations: PublicConsultation[] = [
  {
    id: "mobilidade-sao-tome",
    title: "Prioridades para a mobilidade na cidade de São Tomé",
    summary: "Ajude a escolher as primeiras intervenções para deslocações mais seguras e acessíveis.",
    organizationName: "Câmara Distrital de Água Grande",
    district: "Água Grande",
    closesAt: "2026-07-31T23:59:00.000Z",
    status: "open",
    participantsCount: 438,
    questionsCount: 6,
    options: [
      { id: "passeios", label: "Recuperar passeios e passadeiras", votes: 182 },
      { id: "transporte", label: "Melhorar paragens de transporte", votes: 139 },
      { id: "iluminacao", label: "Reforçar iluminação", votes: 117 }
    ]
  },
  {
    id: "residuos-mercados",
    title: "Novo plano de resíduos para mercados distritais",
    summary: "Partilhe a sua experiência e avalie propostas de recolha, separação e fiscalização.",
    organizationName: "Ação Verde STP",
    district: "Nacional",
    closesAt: "2026-08-14T23:59:00.000Z",
    status: "open",
    participantsCount: 271,
    questionsCount: 8,
    options: [
      { id: "recolha", label: "Mais horários de recolha", votes: 121 },
      { id: "ecopontos", label: "Ecopontos por tipo de resíduo", votes: 97 },
      { id: "formacao", label: "Formação de comerciantes", votes: 53 }
    ]
  },
  {
    id: "programacao-cientifica",
    title: "Temas para a agenda científica comunitária 2026",
    summary: "Resultados da auscultação sobre palestras e oficinas prioritárias.",
    organizationName: "Centro de Ciência do Príncipe",
    district: "Príncipe",
    closesAt: "2026-06-28T23:59:00.000Z",
    status: "closed",
    participantsCount: 194,
    questionsCount: 4,
    options: [
      { id: "oceano", label: "Oceano e pesca sustentável", votes: 86 },
      { id: "tecnologia", label: "Tecnologia na educação", votes: 67 },
      { id: "agricultura", label: "Agricultura resiliente", votes: 41 }
    ]
  }
];

export const demoSurveys: Survey[] = [
  {
    id: "mobilidade-urbana",
    title: "Prioridades para mobilidade urbana em São Tomé",
    summary:
      "Inquérito aberto para recolher opiniões sobre transportes, passeios e segurança viária na capital.",
    status: "open",
    allowAnonymous: true,
    createdBy: "admin-1",
    closesAt: "2026-08-30T23:59:00.000Z",
    responsesCount: 312,
    questions: [
      {
        id: "q1",
        prompt: "Qual deve ser a primeira prioridade de investimento?",
        type: "single_choice",
        options: ["Passeios e passadeiras", "Transporte público", "Iluminação pública", "Sinalização"],
        required: true
      },
      {
        id: "q2",
        prompt: "Que temas adicionais devem ser considerados?",
        type: "multiple_choice",
        options: ["Acessibilidade", "Ciclovias", "Paragens de autocarro", "Estacionamento"],
        required: false
      },
      {
        id: "q3",
        prompt: "Partilhe uma sugestão ou experiência pessoal",
        type: "text",
        options: [],
        required: false
      }
    ]
  },
  {
    id: "saude-comunitaria",
    title: "Acesso a cuidados de saúde comunitários",
    summary:
      "Ajude a identificar barreiras e propostas para melhorar o acesso a serviços de saúde nos distritos.",
    status: "open",
    allowAnonymous: true,
    createdBy: "admin-1",
    closesAt: "2026-09-15T23:59:00.000Z",
    responsesCount: 187,
    questions: [
      {
        id: "q1",
        prompt: "Qual é o principal desafio de acesso à saúde na sua comunidade?",
        type: "single_choice",
        options: [
          "Distância ao posto de saúde",
          "Horários de atendimento",
          "Falta de especialistas",
          "Custo de transporte"
        ],
        required: true
      },
      {
        id: "q2",
        prompt: "Descreva uma situação que gostaria que fosse melhorada",
        type: "text",
        options: [],
        required: false
      }
    ]
  },
  {
    id: "educacao-digital",
    title: "Educação digital nas escolas secundárias",
    summary: "Resultados do inquérito sobre conectividade, equipamentos e formação de professores.",
    status: "closed",
    allowAnonymous: false,
    createdBy: "admin-1",
    closesAt: "2026-06-20T23:59:00.000Z",
    responsesCount: 94,
    questions: [
      {
        id: "q1",
        prompt: "A sua escola dispõe de internet estável?",
        type: "single_choice",
        options: ["Sim, sempre", "Às vezes", "Raramente", "Não"],
        required: true
      }
    ]
  }
];

export const dashboardMetrics: DashboardMetric[] = [
  { label: "Problemas reportados", value: "1 284", change: "+12% este mês", trend: "up" },
  { label: "Em acompanhamento", value: "318", change: "74 atualizados", trend: "up" },
  { label: "Resolvidos", value: "426", change: "+31 neste trimestre", trend: "up" },
  { label: "Participantes ativos", value: "5 942", change: "7 distritos", trend: "neutral" }
];

export const platformStats = [
  { label: "problemas resolvidos", value: 426 },
  { label: "organizações mapeadas", value: 128 },
  { label: "eventos realizados", value: 94 },
  { label: "vozes da comunidade", value: 5942 }
] as const;
