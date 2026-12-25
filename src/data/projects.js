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
  // {
  //   id: 'nome-do-site',
  //   name: 'Nome do site ou plataforma',
  //   type: 'project',
  //   stage: 'published',
  //   platform: 'Web',
  //   category: 'Site / Plataforma Web',
  //   description: 'Resumo do site ou plataforma publicada.',
  //   problemSummary: '',
  //   solutionSummary: '',
  //   technologies: ['React', 'Vite', 'CSS'],
  //   repository: 'https://github.com/NandoDev-lab/repositorio',
  //   demo: 'https://exemplo.com/',
  //   embeddable: true,
  //   icon: '',
  //   screenshots: [],
  // },
]
