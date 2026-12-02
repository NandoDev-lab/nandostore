import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './languageContext.js'
import { supportedLanguages } from './languages.js'
import { additionalTranslations } from './additionalTranslations.js'

// Textos da interface concentrados por idioma. O inglês atua como fallback
// quando uma chave ainda não possui tradução específica em outro idioma.
const translations = {
  'pt-BR': {
    language: 'Idioma',
    all: 'Todos',
    searchLabel: 'Pesquisa',
    resultsFor: 'Resultados para',
    home: 'Início',
    projectsNav: 'Projetos',
    apps: 'Projetos',
    ebooks: 'E-books',
    publications: 'Publicações',
    about: 'Sobre',
    search: 'Pesquisar projetos, stacks ou temas',
    theme: 'Alternar tema',
    portal: 'PORTFÓLIO DE TECNOLOGIA & INOVAÇÃO',
    portfolioEyebrow: 'PORTFÓLIO DE DESENVOLVIMENTO & INOVAÇÃO',
    heroThesis: 'Da identificação de um problema à entrega de uma solução tecnológica.',
    heroHeadlineStart: 'Transformando problemas reais em',
    heroHeadlineAccent: 'soluções digitais.',
    heroSubtitle:
      'Desenvolvimento de software, análise de sistemas e inovação tecnológica. Identifico necessidades, concebo soluções e transformo ideias em produtos funcionais.',
    ctaProjects: 'Conheça meus projetos',
    ctaTrajectory: 'Minha trajetória',
    heroMetricsTitle: 'Evidências do portfólio',
    heroPublishedLabel: 'Produtos publicados',
    heroBuildingLabel: 'Em desenvolvimento',
    heroCaseStudiesLabel: 'Estudos de caso',
    heroQuickAccess: 'Estudos de caso disponíveis',
    heroTitle: 'Transformando problemas reais em',
    heroDescription:
      'Desenvolvimento de software, análise de sistemas e inovação tecnológica. Identifico necessidades, concebo soluções e transformo ideias em produtos funcionais.',
    life: 'soluções digitais.',
    explore: 'Conheça meus projetos',
    discoverBooks: 'Conhecer os e-books',

    // Processo de desenvolvimento (7 etapas)
    processEyebrow: 'MÉTODO DE CONCEPÇÃO E ENTREGA',
    processTitle: 'Como eu transformo ideias em soluções',
    processSubtitle:
      'Mais do que escrever código: cada solução nasce da compreensão real do problema, passa por requisitos e arquitetura claros e só é concluída após testes e validação.',
    processStep1Title: 'Identificação da necessidade',
    processStep1Desc: 'Observação de dificuldades reais, tarefas manuais e oportunidades de melhoria.',
    processStep2Title: 'Análise do problema',
    processStep2Desc: 'Estudo do contexto de uso, limitações atuais, restrições técnicas e objetivo prático.',
    processStep3Title: 'Levantamento de requisitos',
    processStep3Desc: 'Definição das funcionalidades essenciais e das regras de negócio que guiam o produto.',
    processStep4Title: 'Concepção da solução',
    processStep4Desc: 'Desenho do fluxo de uso e da abordagem tecnológica mais aderente ao cenário.',
    processStep5Title: 'Arquitetura e desenvolvimento',
    processStep5Desc: 'Estruturação modular e implementação iterativa utilizando as tecnologias adequadas.',
    processStep6Title: 'Testes e validação',
    processStep6Desc: 'Verificação prática de fluxos, detecção de falhas, ajustes e refinamento técnico.',
    processStep7Title: 'Entrega do produto',
    processStep7Desc: 'Publicação, documentação e disponibilização da solução pronta para uso real.',

    // Estágios de projeto
    stageAll: 'Todos',
    stagePublished: 'Produtos publicados',
    stageInDevelopment: 'Em desenvolvimento',
    stagePrototype: 'Protótipos e experimentos',
    stageDemonstration: 'Projetos demonstrativos',
    stagePublishedSingular: 'Produto publicado',
    stageInDevelopmentSingular: 'Em desenvolvimento',
    stagePrototypeSingular: 'Protótipo / Experimento',
    stageDemonstrationSingular: 'Projeto demonstrativo',

    // Projetos em destaque e cards
    featuredProjectsEyebrow: 'ESTUDOS DE CASO',
    featuredProjectsTitle: 'Projetos em destaque',
    featuredProjectsSubtitle:
      'Explore os projetos a partir do problema que motivou sua criação, da solução concebida, das tecnologias utilizadas e do estudo de caso completo.',
    viewAllProjects: 'Ver todos os projetos',
    labelProblem: 'Problema',
    labelSolution: 'Solução',
    labelTechnologies: 'Tecnologias',
    labelStatus: 'Situação',
    knowProject: 'Conhecer o projeto',
    problemPending: 'Problema em documentação pelo autor.',
    solutionPending: 'Resumo da solução em documentação pelo autor.',
    noProjectsInStage: 'Nenhum projeto cadastrado nesta categoria ainda.',
    noProjectsInStageHint: 'A estrutura já está pronta para receber novos estudos de caso nos arquivos de dados.',

    // Competências e tecnologias (10 áreas)
    competenciesEyebrow: 'ÁREAS DE ATUAÇÃO',
    competenciesTitle: 'Competências e tecnologias',
    competenciesSubtitle:
      'Apresentadas conforme utilização prática nos projetos e na trajetória profissional, sem atribuição artificial de níveis.',
    evidenceLabel: 'Evidência',
    compSoftwareTitle: 'Desenvolvimento de software',
    compSoftwareDesc:
      'Construção de aplicações orientadas a problemas reais com foco em clareza funcional, manutenibilidade e utilidade prática.',
    compSoftwareEvidence: 'Aplicado nos aplicativos Android publicados e no portal NandoStore.',
    compAndroidTitle: 'Desenvolvimento Android',
    compAndroidDesc:
      'Criação, empacotamento e publicação de aplicativos e jogos Android na Google Play Store.',
    compAndroidEvidence: '4 produtos publicados na Google Play e 1 em desenvolvimento.',
    compWebTitle: 'Desenvolvimento Web',
    compWebDesc:
      'Interfaces responsivas, arquitetura modular em componentes, suporte multilíngue, tema claro/escuro e publicação estática automatizada.',
    compWebEvidence: 'Evidenciado no próprio portal NandoStore (React 19, Vite e GitHub Pages).',
    compAutomationTitle: 'Automação de processos',
    compAutomationDesc:
      'Redução de tarefas repetitivas e organização de fluxos envolvendo dados, documentos, sistemas web e rotinas administrativas.',
    compAutomationEvidence: 'Experiência descrita na trajetória; espaço preparado para demonstrações em projects.js.',
    compAnalysisTitle: 'Análise de sistemas',
    compAnalysisDesc:
      'Compreensão do cenário antes do código, identificação de gargalos e organização estruturada de requisitos e regras de negócio.',
    compAnalysisEvidence: 'Formação em ADS e aplicação na concepção dos produtos do portfólio.',
    compArchitectureTitle: 'Arquitetura de soluções',
    compArchitectureDesc:
      'Separação entre camada de dados, lógica de domínio e interface para facilitar evolução, manutenção e reuso.',
    compArchitectureEvidence: 'Estrutura orientada a dados aplicada no NandoStore e nos estudos de caso.',
    compApiTitle: 'Integração de APIs e serviços',
    compApiDesc:
      'Integração com serviços externos, APIs e recursos nativos de dispositivo como voz, áudio e comunicação em rede local.',
    compApiEvidence: 'Recursos de voz/PDF no Esboço Fácil, áudio no VibeCast e Wi-Fi local no NeuroBeat.',
    compAiTitle: 'IA aplicada ao desenvolvimento',
    compAiDesc:
      'Uso estratégico de inteligência artificial como ferramenta de apoio à implementação e prototipação, mantendo análise, orientação e validação humanas.',
    compAiEvidence: 'Documentado na condução técnica e previsto como seção dedicada nos estudos de caso.',
    compDatabaseTitle: 'Banco de dados',
    compDatabaseDesc:
      'Persistência e organização de dados em aplicações, incluindo armazenamento local estruturado de registros, perfis e preferências.',
    compDatabaseEvidence: 'Organização local de esboços no Esboço Fácil e gerenciamento de perfis no VibeCast.',
    compTestingTitle: 'Testes e validação',
    compTestingDesc:
      'Validação de fluxos funcionais, identificação de falhas, correções iterativas e verificação de build e qualidade antes da entrega.',
    compTestingEvidence: 'Ciclo de validação aplicado antes da publicação dos produtos e via lint/build no portal.',

    // Sobre o profissional (Home e página About)
    aboutSectionEyebrow: 'SOBRE O PROFISSIONAL',
    aboutSectionTitle: 'Fernando Saldanha',
    aboutSummaryLead:
      'Profissional de tecnologia com formação em Análise e Desenvolvimento de Sistemas (ADS) e formação técnica em andamento em Automação Industrial.',
    aboutSummaryBody:
      'Minha atuação une software, automação e análise de sistemas. Antes de escrever código, busco compreender o problema, identificar limitações reais e conceber soluções funcionais, organizadas e úteis.',
    readFullTrajectory: 'Ler trajetória completa',
    educationLabel: 'Formação',
    educationAds: 'Análise e Desenvolvimento de Sistemas (ADS)',
    educationAutomation: 'Formação Técnica em Automação Industrial',
    educationCompleted: 'Formação',
    educationInProgress: 'Em andamento',
    pillarSoftware: 'Desenvolvimento de software',
    pillarAutomation: 'Automação de processos',
    pillarAnalysis: 'Análise de sistemas',

    // Contato
    contactEyebrow: 'CONTATO E REDES PROFISSIONAIS',
    contactTitle: 'Vamos conversar sobre tecnologia e soluções',
    contactSubtitle:
      'Recrutadores, empresas e profissionais de tecnologia podem acompanhar meus repositórios, conhecer minha trajetória ou entrar em contato direto pelos canais abaixo.',
    openProfile: 'Acessar perfil',
    sendMessage: 'Conversar no WhatsApp',
    sendEmail: 'Enviar e-mail',

    // Publicações / E-books (preservado)
    publicationsEyebrow: 'PUBLICAÇÕES AUTORAIS',
    publicationsTitle: 'E-books e materiais publicados',
    publicationsSubtitle:
      'Além do portfólio de software, mantenho publicações digitais autorais disponíveis no acervo do NandoStore.',
    explorePublications: 'Explorar e-books',

    // Estudo de Caso (8 seções)
    backToProjects: 'Voltar aos projetos',
    caseStudyEyebrow: 'ESTUDO DE CASO DE PRODUTO',
    caseStudyIndex: 'Navegar pelo estudo de caso',
    caseStudyPrepared: 'Campo preparado para preenchimento posterior com evidências específicas deste projeto.',
    cs1Title: '1. O problema identificado',
    cs2Title: '2. A concepção da solução',
    cs3Title: '3. Levantamento de requisitos',
    cs4Title: '4. Arquitetura e tecnologias',
    cs5Title: '5. Processo de desenvolvimento',
    cs6Title: '6. Testes e validação',
    cs7Title: '7. Resultado e demonstração',
    cs8Title: '8. O que esse projeto demonstra',
    csFunctionalReqs: 'Funcionalidades identificadas',
    csBusinessRules: 'Regras de negócio consideradas',
    csStack: 'Tecnologias e recursos',
    csStructure: 'Estrutura da aplicação',
    csIntegrations: 'Integrações e recursos',
    csDatabase: 'Banco de dados e armazenamento',
    csTechnicalDecisions: 'Decisões técnicas relevantes',
    csDevSummary: 'Construção da solução',
    csChallenges: 'Desafios enfrentados e resoluções',
    csAiSupport: 'Inteligência artificial como ferramenta de apoio',
    csAiNote:
      'A IA é utilizada como apoio à implementação, preservando a condução humana na análise, arquitetura, revisão e validação.',
    csTestingApproach: 'Como o funcionamento foi testado',
    csTestingFindings: 'Problemas encontrados',
    csTestingFixes: 'Correções realizadas',
    csDemoVideos: 'Vídeos demonstrativos',
    csDemoVideosPending: 'Nenhum vídeo demonstrativo cadastrado ainda — espaço pronto para incorporação ou link.',
    csTechnicalDemos: 'Demonstrações técnicas',
    csHighlights: 'Evidências e entregas verificáveis',
    csLinks: 'Acesso ao produto e código',
    csWebsite: 'Acessar site',
    csOtherProjects: 'Explorar outros projetos',
    csOriginalListing: 'Apresentação do produto',
    csStageLabel: 'Situação atual',
    csDataPending: 'Aguardando preenchimento',
    csLightboxClose: 'Fechar imagem',

    // Chaves preservadas do portal
    featured: 'Em destaque',
    selection: 'Seleção editorial',
    recent: 'Mais recentes',
    catalog: 'Portfólio',
    comingSoon: 'PUBLICAÇÃO EM DESTAQUE',
    library: 'Uma biblioteca para',
    pauseThink: 'pausar e pensar.',
    viewBook: 'Ver e-book',
    myProjects: 'Meus projetos',
    universe: 'Universo NandoStore',
    fullCatalog: 'Ver todos os projetos',
    app: 'Aplicativo',
    game: 'Jogo',
    ebook: 'E-book',
    pendingDescription: 'Descrição pendente',
    pendingCategory: 'Categoria pendente',
    details: 'Conhecer o projeto',
    readDetails: 'Ler detalhes',
    pendingLink: 'Link pendente',
    back: 'Voltar',
    aboutAuthor: 'TRAJETÓRIA PROFISSIONAL',
    aboutTitle: 'Software, automação e análise orientados a problemas reais.',
    biographyPending:
      'Esta página está preparada para receber a biografia, foto, redes sociais, contatos e links profissionais do autor.',
    pendingBiography: 'Biografia pendente',
    pendingPhoto: 'Foto pendente',
    pendingSocial: 'Redes sociais pendentes',
    pendingContact: 'Contato pendente',
    readings: 'PUBLICAÇÕES',
    projects: 'PORTFÓLIO DE PROJETOS',
    projectDescription:
      'Filtre por estágio de maturidade para explorar produtos publicados, iniciativas em desenvolvimento, protótipos e demonstrações técnicas.',
    readingDescription: 'Leituras e materiais digitais autorais publicados por Fernando Saldanha.',
    accounting: 'AUTOMAÇÃO DE PROCESSOS',
    accountingTitle: 'Automações contábeis e rotinas com Python',
    accountingDescription:
      'Espaço reservado para estudos de caso e demonstrações práticas de automação de dados, documentos e rotinas.',
    github: 'PROJETOS WEB & REPOSITÓRIOS',
    githubTitle: 'Aplicações e sites demonstrativos no GitHub',
    githubDescription:
      'Vitrine preparada para demonstrar projetos web, protótipos e experimentos técnicos publicados no GitHub.',
    emptyShowcase: 'Nenhuma demonstração cadastrada ainda.',
    addProjects: 'Cadastre projetos reais em',
    nothing: 'Nada encontrado ainda',
    tryAnother: 'Tente buscar por outro nome, tecnologia ou categoria.',
    aboutPortal: 'Sobre o profissional',
    buy: 'Comprar e-book',
    download: 'Baixar projeto',
    sample: 'Ler amostra',
    aboutProject: 'Sobre o projeto',
    unavailable: 'As informações detalhadas deste projeto ainda não foram cadastradas.',
    synopsis: 'Sinopse',
    information: 'Informações técnicas',
    screenshots: 'Capturas de tela e interface',
    screenshotsPending: 'Capturas de tela ainda não cadastradas — espaço pronto para receber imagens reais.',
    digital: 'Digital',
    pending: 'Pendente',
    statusBuilding: 'Em desenvolvimento',
    repository: 'Repositório GitHub',
    demo: 'Demonstração',
    techPending: 'Tecnologias pendentes',
    project: 'Projeto',
    footer: 'Portfólio de Desenvolvimento e Inovação — Fernando Saldanha',
    portuguese: 'Português',
    english: 'English',
    author: 'Autor',
    category: 'Categoria',
    pages: 'Páginas',
    format: 'Formato',
    isbn: 'ISBN',
    publisher: 'Editora',
    platform: 'Plataforma',
    version: 'Versão',
    size: 'Tamanho',
    updated: 'Atualização',
    digitalReading: 'Digital',
    appLabel: 'APLICATIVO',
    gameLabel: 'JOGO',
    ebookLabel: 'E-BOOK',
    projectLabel: 'PROJETO TÉCNICO',
    connector: 'e',
  },
  en: {
    language: 'Language',
    all: 'All',
    searchLabel: 'Search',
    resultsFor: 'Results for',
    home: 'Home',
    projectsNav: 'Projects',
    apps: 'Projects',
    ebooks: 'E-books',
    publications: 'Publications',
    about: 'About',
    search: 'Search projects, stacks or topics',
    theme: 'Toggle theme',
    portal: 'TECHNOLOGY & INNOVATION PORTFOLIO',
    portfolioEyebrow: 'DEVELOPMENT & INNOVATION PORTFOLIO',
    heroThesis: 'From identifying a real problem to delivering a working technological solution.',
    heroHeadlineStart: 'Turning real problems into',
    heroHeadlineAccent: 'digital solutions.',
    heroSubtitle:
      'Software development, systems analysis, and technological innovation. I identify needs, design solutions, and turn ideas into functional products.',
    ctaProjects: 'Explore my projects',
    ctaTrajectory: 'My background',
    heroMetricsTitle: 'Portfolio evidence',
    heroPublishedLabel: 'Published products',
    heroBuildingLabel: 'In development',
    heroCaseStudiesLabel: 'Case studies',
    heroQuickAccess: 'Available case studies',
    heroTitle: 'Turning real problems into',
    heroDescription:
      'Software development, systems analysis, and technological innovation. I identify needs, design solutions, and turn ideas into functional products.',
    life: 'digital solutions.',
    explore: 'Explore my projects',
    discoverBooks: 'Discover e-books',

    processEyebrow: 'ENGINEERING WORKFLOW',
    processTitle: 'How I turn ideas into solutions',
    processSubtitle:
      'Building software goes beyond writing code: it begins with understanding the real need and finishes only when the solution is validated and delivered.',
    processStep1Title: 'Need identification',
    processStep1Desc: 'Spotting real bottlenecks, manual routines, and practical opportunities for improvement.',
    processStep2Title: 'Problem analysis',
    processStep2Desc: 'Studying context of use, current limitations, technical constraints, and desired impact.',
    processStep3Title: 'Requirements gathering',
    processStep3Desc: 'Defining core functionalities and the business rules that shape the solution.',
    processStep4Title: 'Solution design',
    processStep4Desc: 'Designing the user workflow and the most appropriate technical approach.',
    processStep5Title: 'Architecture & development',
    processStep5Desc: 'Modular structure and iterative implementation using suitable technologies.',
    processStep6Title: 'Testing & validation',
    processStep6Desc: 'Practical verification of flows, issue detection, technical fixes, and refinement.',
    processStep7Title: 'Product delivery',
    processStep7Desc: 'Publishing, documenting, and releasing a working solution for real-world use.',

    stageAll: 'All',
    stagePublished: 'Published products',
    stageInDevelopment: 'In development',
    stagePrototype: 'Prototypes & experiments',
    stageDemonstration: 'Demonstration projects',
    stagePublishedSingular: 'Published product',
    stageInDevelopmentSingular: 'In development',
    stagePrototypeSingular: 'Prototype / Experiment',
    stageDemonstrationSingular: 'Demonstration project',

    featuredProjectsEyebrow: 'CASE STUDIES',
    featuredProjectsTitle: 'Featured projects',
    featuredProjectsSubtitle:
      'Explore each project through the problem that motivated it, the solution built, the technologies used, and its complete case study.',
    viewAllProjects: 'View all projects',
    labelProblem: 'Problem',
    labelSolution: 'Solution',
    labelTechnologies: 'Technologies',
    labelStatus: 'Status',
    knowProject: 'Explore case study',
    problemPending: 'Problem statement pending author documentation.',
    solutionPending: 'Solution overview pending author documentation.',
    noProjectsInStage: 'No projects registered in this stage yet.',
    noProjectsInStageHint: 'The data-driven structure is ready to receive new case studies.',

    competenciesEyebrow: 'PRACTICE AREAS',
    competenciesTitle: 'Skills & technologies',
    competenciesSubtitle:
      'Presented strictly according to practical application across projects and professional background, without inflated claims.',
    evidenceLabel: 'Evidence',
    compSoftwareTitle: 'Software development',
    compSoftwareDesc:
      'Building applications focused on real-world problems with clear functionality and maintainable structure.',
    compSoftwareEvidence: 'Applied across published Android apps and the NandoStore portal.',
    compAndroidTitle: 'Android development',
    compAndroidDesc: 'Building, packaging, and publishing Android applications and games on Google Play.',
    compAndroidEvidence: '4 products published on Google Play and 1 currently in development.',
    compWebTitle: 'Web development',
    compWebDesc:
      'Responsive interfaces, modular component architecture, multilingual support, light/dark themes, and automated static deployment.',
    compWebEvidence: 'Demonstrated in NandoStore itself (React 19, Vite, and GitHub Pages).',
    compAutomationTitle: 'Process automation',
    compAutomationDesc:
      'Reducing repetitive manual tasks and structuring workflows involving data, documents, web systems, and administrative routines.',
    compAutomationEvidence: 'Documented in professional background; showcase slots ready in projects.js.',
    compAnalysisTitle: 'Systems analysis',
    compAnalysisDesc:
      'Understanding the scenario before coding, identifying bottlenecks, and structuring requirements and business rules.',
    compAnalysisEvidence: 'ADS academic background and applied product specification across projects.',
    compArchitectureTitle: 'Solution architecture',
    compArchitectureDesc:
      'Separating data models, domain logic, and UI components to support evolution, maintenance, and reuse.',
    compArchitectureEvidence: 'Data-driven architecture applied in NandoStore and case studies.',
    compApiTitle: 'APIs & services integration',
    compApiDesc:
      'Integrating external services, APIs, and native device capabilities such as speech, audio processing, and local networking.',
    compApiEvidence: 'Voice/PDF in Esboço Fácil, live audio in VibeCast, and local Wi-Fi in NeuroBeat.',
    compAiTitle: 'AI applied to development',
    compAiDesc:
      'Using artificial intelligence as an implementation and prototyping assistant while retaining human analysis, direction, review, and validation.',
    compAiEvidence: 'Applied in technical workflows with a dedicated section in every case study.',
    compDatabaseTitle: 'Databases & storage',
    compDatabaseDesc:
      'Data persistence and organization in applications, including structured local storage for outlines, profiles, and user preferences.',
    compDatabaseEvidence: 'Local outline management in Esboço Fácil and radio profile management in VibeCast.',
    compTestingTitle: 'Testing & validation',
    compTestingDesc:
      'Functional flow verification, bug identification, iterative fixes, and build/lint checks before release.',
    compTestingEvidence: 'Applied prior to Google Play releases and via automated lint/build checks on the portal.',

    aboutSectionEyebrow: 'ABOUT THE DEVELOPER',
    aboutSectionTitle: 'Fernando Saldanha',
    aboutSummaryLead:
      'Technology professional with a degree in Systems Analysis and Development (ADS) and currently pursuing technical training in Industrial Automation.',
    aboutSummaryBody:
      'My work brings together software, automation, and systems analysis. Before writing code, I focus on understanding the problem, spotting limitations, and designing practical, functional solutions.',
    readFullTrajectory: 'Read full background',
    educationLabel: 'Education',
    educationAds: 'Systems Analysis and Development (ADS)',
    educationAutomation: 'Technical Training in Industrial Automation',
    educationCompleted: 'Degree',
    educationInProgress: 'In progress',
    pillarSoftware: 'Software development',
    pillarAutomation: 'Process automation',
    pillarAnalysis: 'Systems analysis',

    contactEyebrow: 'CONTACT & PROFESSIONAL NETWORKS',
    contactTitle: 'Let us talk about technology and projects',
    contactSubtitle:
      'Recruiters, companies, and technology professionals can explore my repositories, review my background, or reach out directly below.',
    openProfile: 'Open profile',
    sendMessage: 'Message on WhatsApp',
    sendEmail: 'Send e-mail',

    publicationsEyebrow: 'AUTHOR PUBLICATIONS',
    publicationsTitle: 'Published e-books & digital materials',
    publicationsSubtitle:
      'Alongside software projects, I maintain authored digital publications available in the NandoStore archive.',
    explorePublications: 'Explore e-books',

    backToProjects: 'Back to projects',
    caseStudyEyebrow: 'PRODUCT CASE STUDY',
    caseStudyIndex: 'Case study sections',
    caseStudyPrepared: 'Field prepared for future completion with project-specific evidence from the author.',
    cs1Title: '1. The problem identified',
    cs2Title: '2. Solution conception',
    cs3Title: '3. Requirements gathering',
    cs4Title: '4. Architecture & technologies',
    cs5Title: '5. Development process',
    cs6Title: '6. Testing & validation',
    cs7Title: '7. Results & demonstration',
    cs8Title: '8. What this project demonstrates',
    csFunctionalReqs: 'Identified functionalities',
    csBusinessRules: 'Business rules considered',
    csStack: 'Technologies & capabilities',
    csStructure: 'Application structure',
    csIntegrations: 'Integrations & device features',
    csDatabase: 'Database & storage',
    csTechnicalDecisions: 'Key technical decisions',
    csDevSummary: 'Building the solution',
    csChallenges: 'Challenges & resolutions',
    csAiSupport: 'AI as a development support tool',
    csAiNote:
      'AI supports implementation while human ownership drives analysis, architecture, code review, and validation.',
    csTestingApproach: 'How functionality was tested',
    csTestingFindings: 'Issues identified',
    csTestingFixes: 'Fixes implemented',
    csDemoVideos: 'Demo videos',
    csDemoVideosPending: 'No demo video added yet — slot ready for video embed or link.',
    csTechnicalDemos: 'Technical demonstrations',
    csHighlights: 'Verifiable deliverables',
    csLinks: 'Product & repository links',
    csWebsite: 'Visit website',
    csOtherProjects: 'Explore other case studies',
    csOriginalListing: 'Product overview',
    csStageLabel: 'Current stage',
    csDataPending: 'Awaiting documentation',
    csLightboxClose: 'Close preview',

    featured: 'Featured',
    selection: 'Editorial selection',
    recent: 'Recently added',
    catalog: 'Portfolio',
    comingSoon: 'FEATURED PUBLICATION',
    library: 'A library to',
    pauseThink: 'pause and think.',
    viewBook: 'View e-book',
    myProjects: 'My projects',
    universe: 'NandoStore universe',
    fullCatalog: 'View all projects',
    app: 'App',
    game: 'Game',
    ebook: 'E-book',
    pendingDescription: 'Description pending',
    pendingCategory: 'Category pending',
    details: 'Explore case study',
    readDetails: 'Read details',
    pendingLink: 'Link pending',
    back: 'Back',
    aboutAuthor: 'PROFESSIONAL BACKGROUND',
    aboutTitle: 'Software, automation, and analysis focused on real problems.',
    biographyPending:
      'This page is ready for the author biography, photo, social profiles, contacts and professional links.',
    pendingBiography: 'Biography pending',
    pendingPhoto: 'Photo pending',
    pendingSocial: 'Social profiles pending',
    pendingContact: 'Contact pending',
    readings: 'PUBLICATIONS',
    projects: 'PROJECT PORTFOLIO',
    projectDescription:
      'Filter by maturity stage to explore published products, ongoing builds, prototypes, and technical demonstrations.',
    readingDescription: 'Authored digital publications and reading materials by Fernando Saldanha.',
    accounting: 'PROCESS AUTOMATION',
    accountingTitle: 'Accounting & workflow automation with Python',
    accountingDescription:
      'Dedicated area prepared for real demonstrations and case studies of data, document, and administrative automations.',
    github: 'WEB PROJECTS & REPOSITORIES',
    githubTitle: 'Web applications & demos on GitHub',
    githubDescription:
      'Showcase prepared for web applications, prototypes, and technical experiments published on GitHub.',
    emptyShowcase: 'No demonstration added yet.',
    addProjects: 'Add real projects in',
    nothing: 'Nothing found yet',
    tryAnother: 'Try searching for another name, technology, or category.',
    aboutPortal: 'About the developer',
    buy: 'Buy e-book',
    download: 'Download project',
    sample: 'Read sample',
    aboutProject: 'About the project',
    unavailable: 'Detailed information for this project has not been added yet.',
    synopsis: 'Synopsis',
    information: 'Technical information',
    screenshots: 'Screenshots & interface',
    screenshotsPending: 'Screenshots not added yet — ready for real interface captures.',
    digital: 'Digital',
    pending: 'Pending',
    statusBuilding: 'In development',
    repository: 'GitHub Repository',
    demo: 'Demo',
    techPending: 'Technologies pending',
    project: 'Project',
    footer: 'Software Development & Innovation Portfolio — Fernando Saldanha',
    author: 'Author',
    category: 'Category',
    pages: 'Pages',
    format: 'Format',
    isbn: 'ISBN',
    publisher: 'Publisher',
    platform: 'Platform',
    version: 'Version',
    size: 'Size',
    updated: 'Updated',
    digitalReading: 'Digital',
    appLabel: 'APPLICATION',
    gameLabel: 'GAME',
    ebookLabel: 'E-BOOK',
    projectLabel: 'TECHNICAL PROJECT',
    portuguese: 'Português',
    english: 'English',
    connector: 'and',
  },
}

Object.assign(translations, additionalTranslations)

const originalLanguageLabels = {
  'pt-BR': 'Idioma Original: Português do Brasil',
  en: 'Original language: Brazilian Portuguese',
  es: 'Idioma original: portugués de Brasil',
  de: 'Originalsprache: brasilianisches Portugiesisch',
  ru: 'Исходный язык: бразильский португальский',
  fr: 'Langue d’origine : portugais du Brésil',
}
Object.entries(originalLanguageLabels).forEach(([language, label]) => {
  translations[language].originalLanguage = label
})

const ebookPlatformLabels = {
  'pt-BR': { availableAt: 'Disponível em:', unpublished: 'Ainda não publicado' },
  en: { availableAt: 'Available on:', unpublished: 'Not published yet' },
  es: { availableAt: 'Disponible en:', unpublished: 'Aún no publicado' },
  de: { availableAt: 'Verfügbar bei:', unpublished: 'Noch nicht veröffentlicht' },
  ru: { availableAt: 'Доступно на:', unpublished: 'Ещё не опубликовано' },
  fr: { availableAt: 'Disponible sur :', unpublished: 'Pas encore publié' },
}
Object.entries(ebookPlatformLabels).forEach(([language, labels]) => {
  Object.assign(translations[language], labels)
})

const continueReadingLabels = {
  'pt-BR': 'Continuar lendo...',
  en: 'Continue reading...',
  es: 'Continuar leyendo...',
  de: 'Weiterlesen...',
  ru: 'Читать далее...',
  fr: 'Continuer la lecture...',
}
Object.entries(continueReadingLabels).forEach(([language, label]) => {
  translations[language].continueReading = label
})

const feedbackDefaults = {
  visits: 'Visits',
  share: 'Share',
  close: 'Close',
  feedbackEyebrow: 'Share this portfolio',
  feedbackTitle: 'Found this portfolio relevant?',
  feedbackDescription: 'Share NandoStore with colleagues, recruiters, or anyone interested in software solutions.',
  feedbackAppTitle: 'Interested in this project?',
  feedbackAppDescription: 'Share the {name} case study or leave a rating on Google Play when available.',
  positiveRating: 'Appreciate it',
  rateApp: 'View on Google Play',
  shareSiteText: 'Explore NandoStore — Fernando Saldanha software development portfolio.',
  shareAppText: 'Explore this project case study on NandoStore.',
  copied: 'Link copied',
  maybeLater: 'Maybe later',
}
Object.values(translations).forEach((dictionary) => Object.assign(dictionary, feedbackDefaults))
Object.assign(translations['pt-BR'], {
  visits: 'Visitas',
  share: 'Compartilhar',
  close: 'Fechar',
  feedbackEyebrow: 'Compartilhar portfólio',
  feedbackTitle: 'Achou este portfólio relevante?',
  feedbackDescription: 'Compartilhe o NandoStore com recrutadores, colegas ou interessados em soluções de software.',
  feedbackAppTitle: 'Gostou deste estudo de caso?',
  feedbackAppDescription: 'Compartilhe o projeto {name} ou acesse sua página oficial na Google Play.',
  positiveRating: 'Gostei',
  rateApp: 'Ver na Google Play',
  shareSiteText: 'Conheça o NandoStore — portfólio de desenvolvimento e inovação de Fernando Saldanha.',
  shareAppText: 'Conheça o estudo de caso deste projeto no NandoStore.',
  copied: 'Link copiado',
  maybeLater: 'Talvez depois',
})

// Garante higienização de prefixos antigos caso alguma tradução secundária os contenha.
Object.values(translations).forEach((dictionary) =>
  Object.keys(dictionary).forEach((key) => {
    if (typeof dictionary[key] === 'string') dictionary[key] = dictionary[key].replaceAll('PB. ', '')
  }),
)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('nandostore-language') || 'pt-BR')
  const activeTranslations = translations[language] || translations.en

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key) => activeTranslations[key] || translations.en[key] || key,
      languages: supportedLanguages,
    }),
    [activeTranslations, language],
  )

  useEffect(() => {
    localStorage.setItem('nandostore-language', language)
    document.documentElement.lang = language
  }, [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
