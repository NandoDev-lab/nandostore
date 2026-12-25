// Estrutura orientada a dados para o portfólio técnico, processo de engenharia,
// estágios de maturidade dos projetos e matriz de competências comprovadas.

// Estágios que diferenciam produtos publicados, projetos em andamento,
// protótipos/experimentos e projetos demonstrativos.
export const projectStages = [
  { id: 'all', translationKey: 'stageAll' },
  { id: 'published', translationKey: 'stagePublished' },
  { id: 'in-development', translationKey: 'stageInDevelopment' },
  { id: 'prototype', translationKey: 'stagePrototype' },
  { id: 'demonstration', translationKey: 'stageDemonstration' },
]

// As 7 etapas do processo "Como eu transformo ideias em soluções".
export const developmentProcess = [
  { step: '01', id: 'need', titleKey: 'processStep1Title', descKey: 'processStep1Desc' },
  { step: '02', id: 'analysis', titleKey: 'processStep2Title', descKey: 'processStep2Desc' },
  { step: '03', id: 'requirements', titleKey: 'processStep3Title', descKey: 'processStep3Desc' },
  { step: '04', id: 'conception', titleKey: 'processStep4Title', descKey: 'processStep4Desc' },
  { step: '05', id: 'architecture', titleKey: 'processStep5Title', descKey: 'processStep5Desc' },
  { step: '06', id: 'testing', titleKey: 'processStep6Title', descKey: 'processStep6Desc' },
  { step: '07', id: 'delivery', titleKey: 'processStep7Title', descKey: 'processStep7Desc' },
]

// Matriz de competências organizada pelas 10 áreas definidas para o portfólio.
// Cada área lista exclusivamente tecnologias/práticas respaldadas por profile.js,
// apps.js ou pelo próprio código deste repositório, vinculadas a evidências reais.
export const competencyAreas = [
  {
    id: 'software-dev',
    titleKey: 'compSoftwareTitle',
    descKey: 'compSoftwareDesc',
    technologies: ['React Native', 'Python', 'JavaScript', 'React'],
    evidenceProjects: ['esboco-facil', 'vibecast', 'neurobeat'],
    evidenceKey: 'compSoftwareEvidence',
  },
  {
    id: 'android-dev',
    titleKey: 'compAndroidTitle',
    descKey: 'compAndroidDesc',
    technologies: ['Android', 'Android Studio', 'Publicação Google Play'],
    evidenceProjects: ['esboco-facil', 'vibecast', 'neurobeat', 'enigma'],
    evidenceKey: 'compAndroidEvidence',
  },
  {
    id: 'web-dev',
    titleKey: 'compWebTitle',
    descKey: 'compWebDesc',
    technologies: ['React 19', 'Vite', 'HTML5', 'CSS3', 'GitHub Pages'],
    evidenceProjects: [],
    evidenceKey: 'compWebEvidence',
  },
  {
    id: 'automation',
    titleKey: 'compAutomationTitle',
    descKey: 'compAutomationDesc',
    technologies: ['Python', 'Rotinas administrativas', 'Dados e documentos', 'Sistemas web'],
    evidenceProjects: [],
    evidenceKey: 'compAutomationEvidence',
  },
  {
    id: 'systems-analysis',
    titleKey: 'compAnalysisTitle',
    descKey: 'compAnalysisDesc',
    technologies: ['Formação em ADS', 'Levantamento de requisitos', 'Regras de negócio'],
    evidenceProjects: ['esboco-facil', 'vibecast'],
    evidenceKey: 'compAnalysisEvidence',
  },
  {
    id: 'solution-architecture',
    titleKey: 'compArchitectureTitle',
    descKey: 'compArchitectureDesc',
    technologies: ['Arquitetura orientada a dados', 'Componentização', 'Separação de responsabilidades'],
    evidenceProjects: ['vibecast', 'esboco-facil'],
    evidenceKey: 'compArchitectureEvidence',
  },
  {
    id: 'api-integration',
    titleKey: 'compApiTitle',
    descKey: 'compApiDesc',
    technologies: ['Integração de serviços e APIs', 'Recursos nativos (voz e áudio)', 'Wi-Fi local'],
    evidenceProjects: ['esboco-facil', 'vibecast', 'neurobeat'],
    evidenceKey: 'compApiEvidence',
  },
  {
    id: 'ai-dev',
    titleKey: 'compAiTitle',
    descKey: 'compAiDesc',
    technologies: ['IA aplicada ao desenvolvimento', 'Análise e revisão humana', 'Prototipação assistida'],
    evidenceProjects: [],
    evidenceKey: 'compAiEvidence',
  },
  {
    id: 'databases',
    titleKey: 'compDatabaseTitle',
    descKey: 'compDatabaseDesc',
    technologies: ['Armazenamento de dados', 'Persistência local', 'Estruturação de registros'],
    evidenceProjects: ['esboco-facil', 'vibecast'],
    evidenceKey: 'compDatabaseEvidence',
  },
  {
    id: 'testing-validation',
    titleKey: 'compTestingTitle',
    descKey: 'compTestingDesc',
    technologies: ['Validação funcional', 'Identificação e correção de falhas', 'Build e lint'],
    evidenceProjects: ['esboco-facil', 'vibecast', 'neurobeat'],
    evidenceKey: 'compTestingEvidence',
  },
]

// Catálogos independentes de projetos demonstráveis, protótipos e automações.
// Qualquer item adicionado aqui com id, name e caseStudy abre automaticamente
// sua própria página de estudo de caso em #/project/{id}.
// Adicione somente projetos e demonstrações reais.
export const accountingAutomationProjects = [
  // Exemplo de estrutura pronta para estudo de caso completo:
  // {
  //   id: 'nome-da-automacao',
  //   name: 'Nome da automação',
  //   type: 'project',
  //   stage: 'demonstration', // 'published' | 'in-development' | 'prototype' | 'demonstration'
  //   platform: 'Python / Desktop',
  //   category: 'Automação de processos',
  //   description: 'Resumo curto da solução.',
  //   problemSummary: 'Problema real que motivou a criação.',
  //   solutionSummary: 'Como a automação resolve o fluxo.',
  //   technologies: ['Python'],
  //   repository: '',
  //   demo: '',
  //   icon: '',
  //   screenshots: [],
  //   caseStudy: {
  //     problem: '',
  //     solutionConception: '',
  //     requirements: { functional: [], businessRules: [] },
  //     architecture: { stack: ['Python'], structure: '', integrations: [], database: '', technicalDecisions: '' },
  //     development: { summary: '', challenges: [], aiAssistance: '' },
  //     testing: { approach: '', findings: [], fixes: [] },
  //     results: { demoVideos: [], highlights: [], technicalDemos: [] },
  //     competenciesDemonstrated: [],
  //   },
  // },
]

export const githubWebsiteProjects = [
  // Cada site cadastrado aqui com `demo` (URL publicada) carrega automaticamente
  // um preview interativo em iframe na seção "Sites e plataformas" e no Estudo de Caso.
  // Defina `embeddable: false` somente se o domínio bloquear exibição em iframe (X-Frame-Options/CSP).
  {
    id: 'gramalex',
    name: 'GramaLex',
    type: 'project',
    stage: 'published',
    status: 'Publicado na Web (PWA)',
    platform: 'Web / PWA',
    category: 'Plataforma Web / PWA',
    description: 'Dicionário gramatical multilíngue pessoal.',
    problemSummary:
      'Organizar e consultar referências gramaticais em múltiplos idiomas de forma pessoal, rápida e acessível diretamente pelo navegador ou como aplicativo instalável (PWA).',
    solutionSummary:
      'Aplicação web progressiva (PWA) publicada na Vercel que funciona como um dicionário gramatical multilíngue pessoal.',
    fullDescription: 'GramaLex — Dicionário gramatical multilíngue pessoal, publicado como aplicação web progressiva (PWA).',
    keywords: ['gramalex', 'pwa', 'dicionário', 'gramática', 'multilíngue', 'web', 'vercel'],
    technologies: ['Web', 'PWA', 'Vercel'],
    repository: '',
    demo: 'https://gramalex-pwa.vercel.app/',
    website: 'https://gramalex-pwa.vercel.app/',
    embeddable: true,
    icon: '',
    screenshots: [],
    caseStudy: {
      problem:
        'A consulta e organização pessoal de conteúdos gramaticais em diferentes idiomas exige uma ferramenta dedicada, rápida e acessível tanto no computador quanto no celular.',
      solutionConception:
        'O GramaLex foi concebido como uma aplicação web progressiva (PWA) para atuar como dicionário gramatical multilíngue pessoal, publicado na web com acesso imediato pelo navegador.',
      requirements: {
        functional: [
          'Consulta e organização de conteúdo como dicionário gramatical multilíngue pessoal.',
          'Acesso direto via navegador com suporte a aplicação web progressiva (PWA).',
        ],
        businessRules: [],
      },
      architecture: {
        stack: ['Web', 'PWA'],
        structure: '',
        integrations: [],
        database: '',
        technicalDecisions: '',
      },
      development: {
        summary: '',
        challenges: [],
        aiAssistance: '',
      },
      testing: {
        approach: '',
        findings: [],
        fixes: [],
      },
      results: {
        demoVideos: [],
        highlights: ['Aplicação web progressiva (PWA) publicada e acessível publicamente em https://gramalex-pwa.vercel.app/.'],
        technicalDemos: [{ label: 'GramaLex (PWA)', url: 'https://gramalex-pwa.vercel.app/' }],
      },
      competenciesDemonstrated: [
        'Desenvolvimento e publicação de aplicação web progressiva (PWA)',
        'Publicação de plataforma web em produção',
      ],
    },
  },
  {
    id: 'responsible',
    name: 'Responsible',
    type: 'project',
    stage: 'published',
    status: 'Publicado na Web (PWA)',
    platform: 'Web / PWA',
    category: 'Plataforma Web / Produtividade',
    description:
      'Organizador inteligente de rotina doméstica. Distribua tarefas de forma equilibrada ao longo da semana, mesmo offline.',
    problemSummary:
      'Distribuir e acompanhar tarefas domésticas de forma equilibrada ao longo da semana sem perder a organização no dia a dia, inclusive quando não há conexão com a internet.',
    solutionSummary:
      'Plataforma web progressiva (PWA) para organização inteligente de rotina doméstica, permitindo distribuir tarefas equilibradamente ao longo da semana com suporte offline.',
    fullDescription:
      'Responsible — Organizador inteligente de rotina doméstica. Distribua tarefas de forma equilibrada ao longo da semana, mesmo offline.',
    keywords: ['responsible', 'rotina doméstica', 'tarefas', 'organizador', 'pwa', 'offline', 'web', 'vercel'],
    technologies: ['Web', 'PWA', 'Suporte Offline', 'Vercel'],
    repository: '',
    demo: 'https://responsible-eight.vercel.app/',
    website: 'https://responsible-eight.vercel.app/',
    embeddable: true,
    icon: '',
    screenshots: [],
    caseStudy: {
      problem:
        'Organizar a rotina doméstica semanal de forma equilibrada exige visibilidade clara das tarefas e praticidade de acesso no cotidiano, mesmo em momentos sem conexão com a internet.',
      solutionConception:
        'O Responsible foi concebido como um organizador inteligente de rotina doméstica em formato de aplicação web progressiva (PWA), estruturado para distribuir tarefas de maneira equilibrada ao longo da semana com funcionamento offline.',
      requirements: {
        functional: [
          'Organização inteligente da rotina doméstica.',
          'Distribuição equilibrada de tarefas ao longo da semana.',
          'Funcionamento como aplicação web progressiva (PWA) com suporte offline.',
        ],
        businessRules: [],
      },
      architecture: {
        stack: ['Web', 'PWA', 'Vercel'],
        structure: '',
        integrations: ['Manifesto PWA e suporte offline no navegador'],
        database: '',
        technicalDecisions: '',
      },
      development: {
        summary: '',
        challenges: [],
        aiAssistance: '',
      },
      testing: {
        approach: '',
        findings: [],
        fixes: [],
      },
      results: {
        demoVideos: [],
        highlights: [
          'Plataforma web progressiva (PWA) publicada e acessível em https://responsible-eight.vercel.app/.',
        ],
        technicalDemos: [{ label: 'Responsible (PWA)', url: 'https://responsible-eight.vercel.app/' }],
      },
      competenciesDemonstrated: [
        'Concepção e desenvolvimento de plataforma web de produtividade (PWA)',
        'Arquitetura com suporte offline e publicação em produção na Vercel',
      ],
    },
  },
  {
    id: 'rifatudo',
    name: 'RifaTudo',
    type: 'project',
    stage: 'published',
    status: 'Publicado na Web',
    platform: 'Web / Next.js',
    category: 'Plataforma Web',
    description: 'Plataforma para criação e gerenciamento de rifas virtuais com cartelas de números ou nomes.',
    problemSummary:
      'Organizar rifas de forma manual em papel ou planilhas dificulta o controle de participantes, a escolha de números ou nomes e o acompanhamento das cartelas.',
    solutionSummary:
      'Plataforma web desenvolvida em Next.js para criar e gerenciar rifas virtuais com cartelas configuráveis por números ou nomes.',
    fullDescription:
      'RifaTudo — Plataforma para criação e gerenciamento de rifas virtuais com cartelas de números ou nomes.',
    keywords: ['rifatudo', 'rifa virtual', 'cartelas', 'números', 'nomes', 'nextjs', 'web', 'vercel'],
    technologies: ['Next.js', 'React', 'Vercel'],
    repository: '',
    demo: 'https://rifatudo-3s58.vercel.app/',
    website: 'https://rifatudo-3s58.vercel.app/',
    embeddable: true,
    icon: '',
    screenshots: [],
    caseStudy: {
      problem:
        'A gestão manual de rifas frequentemente gera descontrole na reserva de números ou nomes, dificuldade de compartilhamento e retrabalho no acompanhamento das cartelas.',
      solutionConception:
        'O RifaTudo foi concebido como uma plataforma web em Next.js dedicada à criação e ao gerenciamento de rifas virtuais, oferecendo cartelas baseadas tanto em números quanto em nomes.',
      requirements: {
        functional: [
          'Criação e gerenciamento de rifas virtuais.',
          'Suporte a cartelas com números ou nomes.',
        ],
        businessRules: [],
      },
      architecture: {
        stack: ['Next.js', 'React', 'Vercel'],
        structure: '',
        integrations: [],
        database: '',
        technicalDecisions: '',
      },
      development: {
        summary: '',
        challenges: [],
        aiAssistance: '',
      },
      testing: {
        approach: '',
        findings: [],
        fixes: [],
      },
      results: {
        demoVideos: [],
        highlights: [
          'Plataforma web publicada em produção na Vercel: https://rifatudo-3s58.vercel.app/.',
        ],
        technicalDemos: [{ label: 'RifaTudo (Web)', url: 'https://rifatudo-3s58.vercel.app/' }],
      },
      competenciesDemonstrated: [
        'Desenvolvimento de plataforma web interativa com Next.js',
        'Publicação e disponibilização de plataforma em produção na Vercel',
      ],
    },
  },
  {
    id: 'pokenextjs',
    name: 'PokeNextJS',
    type: 'project',
    stage: 'demonstration',
    status: 'Publicado na Vercel',
    platform: 'Web / Next.js',
    category: 'Projeto Demonstrativo Web',
    description: 'Um dos primeiros projetos web desenvolvidos com Next.js, publicado na Vercel.',
    problemSummary:
      'Explorar na prática a criação e publicação de uma aplicação web utilizando Next.js como um dos primeiros projetos com o framework.',
    solutionSummary:
      'Aplicação web desenvolvida em Next.js e publicada na Vercel como projeto demonstrativo inicial com o framework.',
    fullDescription: 'PokeNextJS — um dos primeiros projetos criados em Next.js e publicados na Vercel.',
    keywords: ['pokenextjs', 'nextjs', 'next.js', 'react', 'web', 'vercel', 'demonstrativo'],
    technologies: ['Next.js', 'React', 'Vercel'],
    repository: '',
    demo: 'https://pokenextjs-kt3woz11k-fernando-saldanhas-projects.vercel.app/',
    website: 'https://pokenextjs-kt3woz11k-fernando-saldanhas-projects.vercel.app/',
    embeddable: true,
    icon: '',
    screenshots: [],
    caseStudy: {
      problem:
        'Projeto inicial voltado à prática e consolidação do desenvolvimento web moderno utilizando Next.js desde a construção até o deploy em produção.',
      solutionConception:
        'Desenvolvimento do PokeNextJS com Next.js e publicação direta na Vercel, servindo como marco inicial na trajetória com o framework.',
      requirements: {
        functional: [],
        businessRules: [],
      },
      architecture: {
        stack: ['Next.js', 'React', 'Vercel'],
        structure: '',
        integrations: [],
        database: '',
        technicalDecisions: '',
      },
      development: {
        summary: '',
        challenges: [],
        aiAssistance: '',
      },
      testing: {
        approach: '',
        findings: [],
        fixes: [],
      },
      results: {
        demoVideos: [],
        highlights: [
          'Um dos primeiros projetos desenvolvidos em Next.js, publicado e acessível na Vercel.',
        ],
        technicalDemos: [
          {
            label: 'PokeNextJS (Vercel)',
            url: 'https://pokenextjs-kt3woz11k-fernando-saldanhas-projects.vercel.app/',
          },
        ],
      },
      competenciesDemonstrated: [
        'Desenvolvimento de aplicação web com Next.js',
        'Deploy e publicação de projetos web na Vercel',
      ],
    },
  },
]
