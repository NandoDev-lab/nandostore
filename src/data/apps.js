// Catálogo estático de produtos e projetos de software.
// Cada registro preserva os campos de exibição e adiciona a estrutura `stage`
// e `caseStudy` para alimentar tanto os cards de destaque quanto a página de
// estudo de caso individual.
//
// Valores válidos para `stage`:
// - 'published'       -> Produto publicado
// - 'in-development'  -> Em desenvolvimento
// - 'prototype'       -> Protótipo / Experimento
// - 'demonstration'   -> Projeto demonstrativo
//
// REGRA DE INTEGRIDADE: mantenha campos sem confirmação vazios ('', []).
// A interface exibe indicadores claros de preenchimento pendente sem inventar dados.
export const apps = [
  {
    id: 'esboco-facil',
    name: 'Esboço Fácil',
    description: 'Crie esboços de pregações de forma rápida, prática e inteligente com o Esboço Fácil.',
    category: 'Produtividade',
    platform: 'Android',
    stage: 'published',
    status: 'Publicado na Google Play',
    type: 'app',
    keywords: ['esboço', 'pregação', 'voz', 'pdf', 'android', 'app'],
    icon: './images/apps/esbocoFacil_icon_512x512px.png',
    featured: true,
    screenshots: [],
    version: '',
    size: '',
    createdAt: '',
    updatedAt: '',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.nandohypesoft.myapp',
    download: '',
    github: '',
    website: '',
    technologies: ['Android', 'Reconhecimento de voz', 'Leitura por voz (TTS)', 'Exportação em PDF'],
    problemSummary:
      'Pastores, pregadores, líderes e estudantes precisam registrar ideias de mensagens com agilidade em qualquer lugar e mantê-las organizadas para revisão e uso em pregações e estudos.',
    solutionSummary:
      'Aplicativo Android que transforma fala em esboços organizados localmente por data, com edição livre, leitura em voz alta para revisão e exportação em PDF.',
    fullDescription: `Transforme suas ideias em mensagens completas usando apenas a sua voz. O aplicativo é ideal para pastores, pregadores, líderes e estudantes da Palavra que desejam organizar sermões com mais agilidade e qualidade.

Com o reconhecimento de voz integrado, você pode criar esboços falando naturalmente, registrar ideias em qualquer lugar e ganhar muito mais velocidade na preparação das suas mensagens.

Todos os seus esboços ficam organizados diretamente no seu celular, com uma lista simples e prática, ordenada por data e com acesso rápido sempre que precisar.

Você também pode editar seus esboços a qualquer momento, ajustando o conteúdo, melhorando a estrutura e deixando suas mensagens mais claras e bem organizadas.

Além disso, o aplicativo conta com leitura por voz, permitindo que você escute seus esboços, revise conteúdos e até estude enquanto realiza outras atividades.

Outra funcionalidade importante é a exportação em PDF, que permite gerar arquivos dos seus esboços para compartilhar com outras pessoas ou utilizar durante pregações e estudos.

O aplicativo foi desenvolvido para ser simples, moderno e eficiente, funcionando de forma prática no dia a dia e ajudando você a focar no que realmente importa: a mensagem.

Se você busca uma forma mais rápida e organizada de criar seus esboços de pregação, o Esboço Fácil é a solução ideal.`,
    caseStudy: {
      problem:
        'A preparação de sermões e estudos frequentemente começa com ideias que surgem longe de um computador ou caderno. Pastores, pregadores, líderes e estudantes precisam de uma maneira prática de capturar essas ideias rapidamente, estruturá-las sem atrito, revisá-las no dia a dia e gerar um material pronto para uso ou compartilhamento.',
      solutionConception:
        'A proposta foi centrar o fluxo no dispositivo que já acompanha o usuário o tempo todo: o celular. Em vez de exigir digitação longa em tela pequena, o aplicativo parte da captura por voz, armazena os esboços em uma lista cronológica acessível offline no próprio aparelho, permite edição estrutural posterior, oferece revisão auditiva por leitura em voz alta e conclui o ciclo com exportação em PDF.',
      requirements: {
        functional: [
          'Criação de esboços usando reconhecimento de voz integrado.',
          'Armazenamento local no celular com listagem ordenada por data e acesso rápido.',
          'Edição completa de conteúdo e estrutura dos esboços a qualquer momento.',
          'Leitura em voz alta (Text-to-Speech) para revisão e estudo durante outras atividades.',
          'Exportação de esboços em formato PDF para uso em pregações ou compartilhamento.',
        ],
        businessRules: [],
      },
      architecture: {
        stack: ['Android'],
        structure: '',
        integrations: ['Reconhecimento de voz do dispositivo', 'Síntese de voz (TTS)', 'Geração de documento PDF'],
        database: 'Armazenamento local no dispositivo (tecnologia específica a detalhar)',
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
        highlights: ['Aplicativo publicado e disponível publicamente na Google Play Store.'],
        technicalDemos: [],
      },
      competenciesDemonstrated: [
        'Identificação de necessidade prática e concepção de produto digital',
        'Definição de fluxo funcional ponta a ponta (captura, organização, revisão e exportação)',
        'Integração de recursos de voz (STT/TTS) e geração de PDF em ambiente mobile',
        'Desenvolvimento e publicação de aplicativo Android na Google Play',
      ],
    },
  },
  {
    id: 'vibecast',
    name: 'VibeCast',
    description: 'Transforme seu celular em um estúdio de rádio web.',
    category: 'Áudio e Transmissão',
    platform: 'Android',
    stage: 'published',
    status: 'Publicado na Google Play',
    type: 'app',
    keywords: ['podcast', 'áudio', 'rádio', 'streaming', 'ducking', 'android'],
    icon: './images/apps/VibeCast_Studio_icon_512x512px.png',
    featured: true,
    screenshots: [],
    version: '',
    size: '',
    createdAt: '',
    updatedAt: '',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.nandohypesoft.vibecast',
    download: '',
    github: '',
    website: '',
    technologies: ['Android', 'Mixagem de áudio', 'Audio Ducking', 'Reconexão automática'],
    problemSummary:
      'Operar uma rádio web normalmente depende de computador, mesa de áudio e múltiplos softwares, limitando transmissões móveis com controle simultâneo de voz, trilha e vinhetas.',
    solutionSummary:
      'Estúdio móvel para Android com múltiplos perfis de rádio, controle independente de microfone e música, ducking automático de voz, jingles, playlists e reconexão automática.',
    fullDescription: `Crie e gerencie diferentes perfis de rádio.

- Controle microfone e música de forma independente.
- Use ducking para destacar sua voz durante a transmissão.
- Ajuste volume, ganho, ruído e eco do microfone.
- Adicione até 5 jingles à sua programação.
- Monte playlists com até 5 músicas.
- Conte com reconexão automática da transmissão.
- Tenha contagem regressiva para suas músicas.

VibeCast: sua voz, sua música, sua rádio.`,
    caseStudy: {
      problem:
        'Quem produz conteúdo para rádio web precisa alternar entre fala, músicas e vinhetas sem perder estabilidade de transmissão nem qualidade de áudio. Fazer isso fora de um estúdio tradicional exige concentrar controles de mixagem, perfis de conexão e automações essenciais em uma interface móvel utilizável ao vivo.',
      solutionConception:
        'A solução foi projetada para reproduzir no smartphone os controles essenciais de uma mesa de operação de rádio: perfis configuráveis, canais independentes para microfone e música, ducking para reduzir automaticamente a trilha durante a fala, ajustes finos de microfone, banco rápido de jingles, playlist com contagem regressiva e reconexão automática diante de oscilações de rede.',
      requirements: {
        functional: [
          'Criação e gerenciamento de múltiplos perfis de rádio.',
          'Controle independente de microfone e música.',
          'Recurso de ducking para destacar a voz sobre a trilha sonora durante a transmissão.',
          'Ajustes de microfone para volume, ganho, ruído e eco.',
          'Inserção e disparo de jingles na programação.',
          'Montagem de playlists com contagem regressiva para cada música.',
          'Reconexão automática da transmissão em caso de queda.',
        ],
        businessRules: [
          'Limite configurado de até 5 jingles por programação.',
          'Playlists estruturadas com até 5 músicas e acompanhamento regressivo de tempo.',
          'Recuperação automática de transmissão sem interromper o fluxo do operador.',
        ],
      },
      architecture: {
        stack: ['Android'],
        structure: '',
        integrations: ['Captura e processamento de áudio', 'Transmissão de rádio web'],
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
        highlights: ['Aplicativo publicado e disponível publicamente na Google Play Store.'],
        technicalDemos: [],
      },
      competenciesDemonstrated: [
        'Concepção de ferramenta especializada para operação ao vivo em dispositivos móveis',
        'Modelagem de requisitos de áudio em tempo real (mixagem, ducking, ganho, ruído e eco)',
        'Preocupação com resiliência operacional por meio de reconexão automática',
        'Desenvolvimento e publicação de aplicativo Android na Google Play',
      ],
    },
  },
  {
    id: 'neurobeat',
    name: 'NeuroBeat',
    description: 'NeuroBeat é um jogo inspirado no clássico Genius, trazendo uma experiência moderna que envolve memória, reflexos e ritmo.',
    category: 'Jogo de Memória e Ritmo',
    platform: 'Android',
    stage: 'published',
    status: 'Publicado na Google Play',
    type: 'game',
    keywords: ['música', 'foco', 'jogo', 'memória', 'ritmo', 'wifi', 'pvp', 'android'],
    icon: './images/apps/NeuroBeat_icon_512x512px.png',
    featured: true,
    screenshots: [],
    version: '',
    size: '',
    createdAt: '',
    updatedAt: '',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.nandohypesoft.neurobeat',
    download: '',
    github: '',
    website: '',
    technologies: ['Android', 'Sincronização de áudio e luzes', 'Multiplayer Wi-Fi local'],
    problemSummary:
      'Adaptar a dinâmica clássica de jogos de memória por cores e sons para dispositivos móveis com foco em ritmo, reflexos e partidas competitivas locais entre jogadores.',
    solutionSummary:
      'Jogo Android inspirado no clássico Genius com repetição progressiva de sequências de sons e luzes, modo solo e modo PvP no mesmo dispositivo ou via Wi-Fi local.',
    fullDescription: `Repita sequências de sons e luzes, desafie sua concentração e teste seus limites em partidas solo ou no modo PvP, com vários jogadores no mesmo dispositivo ou via conexão Wi-Fi local. Uma competição divertida e intensa para descobrir quem tem a mente mais rápida.`,
    caseStudy: {
      problem:
        'Jogos casuais de memória costumam se limitar a partidas individuais repetitivas. Havia a oportunidade de atualizar a mecânica clássica inspirada no Genius unindo estímulos sonoros, visuais e ritmo em uma experiência mobile que também permitisse competição direta entre amigos no mesmo ambiente.',
      solutionConception:
        'O jogo foi concebido em torno de sequências progressivas de sons e luzes que exigem atenção, memória e velocidade de reação, expandindo o formato solo com modos competitivos PvP — tanto compartilhando o mesmo dispositivo quanto conectando aparelhos via rede Wi-Fi local.',
      requirements: {
        functional: [
          'Geração e reprodução de sequências de sons e luzes para repetição pelo jogador.',
          'Modo solo para treino progressivo de memória, reflexos e concentração.',
          'Modo PvP multiplayer no mesmo dispositivo.',
          'Modo PvP multiplayer via conexão Wi-Fi local.',
        ],
        businessRules: [],
      },
      architecture: {
        stack: ['Android'],
        structure: '',
        integrations: ['Reprodução sincronizada de áudio e feedback visual', 'Comunicação em rede Wi-Fi local'],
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
        highlights: ['Jogo publicado e disponível publicamente na Google Play Store.'],
        technicalDemos: [],
      },
      competenciesDemonstrated: [
        'Desenvolvimento de lógica interativa de jogo com foco em tempo de resposta e ritmo',
        'Implementação de experiência multiplayer local (mesmo aparelho e Wi-Fi local)',
        'Publicação de produto Android na Google Play',
      ],
    },
  },
  {
    id: 'enigma',
    name: 'Enigma',
    description: 'Jogo baseado em semântica de palavras com sistema de ranking e possibilidade de ajudas e dicas.',
    category: 'Jogo de Palavras',
    platform: 'Android',
    stage: 'published',
    status: 'Publicado na Google Play',
    type: 'game',
    keywords: ['jogo', 'enigma', 'semântica', 'palavras', 'ranking', 'ajudas', 'dicas', 'android'],
    icon: './images/apps/icone_enigma_512x512.jpeg',
    featured: true,
    screenshots: [],
    version: '',
    size: '',
    createdAt: '',
    updatedAt: '',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.nandohypesoft.enigma_game',
    download: '',
    github: '',
    website: '',
    technologies: ['Android', 'Semântica de palavras', 'Sistema de ranking'],
    problemSummary:
      'Proposta de jogo baseado em semântica de palavras, combinando raciocínio associativo, sistema de ranking e recursos de ajudas e dicas.',
    solutionSummary:
      'Jogo Android centrado em semântica de palavras, com sistema de ranking e possibilidade de utilizar ajudas e dicas durante as partidas.',
    fullDescription:
      'Jogo baseado em semântica de palavras com sistema de ranking e possibilidade de ajudas e dicas.',
    caseStudy: {
      problem:
        'O Enigma propõe uma experiência de jogo baseada em semântica de palavras, combinando raciocínio associativo com um sistema de ranking e recursos de ajudas e dicas.',
      solutionConception:
        'A solução foi concebida como um jogo Android centrado em semântica de palavras, integrando sistema de ranking para acompanhar o desempenho e possibilidade de ajudas e dicas ao longo do desafio.',
      requirements: {
        functional: [
          'Mecânica de jogo baseada em semântica de palavras.',
          'Sistema de ranking.',
          'Possibilidade de utilizar ajudas e dicas durante as partidas.',
        ],
        businessRules: [],
      },
      architecture: {
        stack: ['Android'],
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
        highlights: ['Jogo publicado e disponível na Google Play Store.'],
        technicalDemos: [],
      },
      competenciesDemonstrated: [
        'Concepção e desenvolvimento de mecânica de jogo baseada em semântica de palavras',
        'Implementação de sistema de ranking e recursos de ajudas e dicas',
        'Desenvolvimento e publicação de jogo Android na Google Play',
      ],
    },
  },
  {
    id: 'worshiplab',
    name: 'WorshipLab',
    description: '',
    category: '',
    platform: 'Android',
    stage: 'in-development',
    status: 'Em breve',
    type: 'app',
    keywords: ['worshiplab', 'midi', 'workstation', 'layers', 'efeitos', 'mixagem', 'em breve', 'em desenvolvimento', 'android'],
    icon: './images/apps/worshiplab_icon_512x512px.png',
    featured: false,
    screenshots: [],
    version: '',
    size: '',
    createdAt: '',
    updatedAt: '',
    googlePlay: '',
    download: '',
    github: '',
    website: '',
    technologies: ['Android', 'MIDI'],
    problemSummary:
      'Criado como uma workstation instrumental via MIDI que reúne recursos normalmente dispersos em vários apps separados, o WorshipLab nasceu principalmente para sanar problemas no uso de múltiplos layers de instrumentos, além da ativação de efeitos e mixagens individuais de cada instrumento.',
    solutionSummary: '',
    fullDescription: '',
    caseStudy: {
      problem:
        'O WorshipLab foi criado como uma workstation instrumental via MIDI com o acréscimo de vários recursos úteis que muitas vezes ficam espalhados em aplicativos separados. O projeto veio principalmente para sanar os problemas no uso de múltiplos layers de instrumentos e, sobretudo, na ativação de efeitos e nas mixagens individuais de cada instrumento.',
      solutionConception: '',
      requirements: {
        functional: [],
        businessRules: [],
      },
      architecture: {
        stack: ['Android'],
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
        highlights: [],
        technicalDemos: [],
      },
      competenciesDemonstrated: [],
    },
  },
]
