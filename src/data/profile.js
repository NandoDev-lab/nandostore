// Fonte de dados do profissional. `biography` é o texto original e
// `biographyTranslations` usa os códigos de languages.js; as páginas recorrem
// ao original quando não encontram tradução para o idioma ativo.
// Todos os dados factuais abaixo são derivados diretamente da biografia fornecida.
export const profile = {
  name: 'Fernando Saldanha',

  // Metadados factuais extraídos exclusivamente da biografia do profissional.
  education: [
    { id: 'ads', labelKey: 'educationAds', statusKey: 'educationCompleted' },
    { id: 'industrial-automation', labelKey: 'educationAutomation', statusKey: 'educationInProgress' },
  ],

  pillars: ['pillarSoftware', 'pillarAutomation', 'pillarAnalysis'],

  biography: `
Sou profissional de tecnologia com formação em **Análise e Desenvolvimento de Sistemas (ADS)** e atualmente em formação técnica em **Automação Industrial**, construindo uma trajetória que combina desenvolvimento de software, automação de processos e análise de sistemas.

Tenho experiência prática no desenvolvimento de aplicações para **Android e projetos multiplataforma**, trabalhando com tecnologias como **React Native, Python e Android Studio**, além de integração de serviços, armazenamento de dados, APIs e recursos de inteligência artificial.

Também desenvolvo soluções de **automação de processos**, buscando reduzir tarefas repetitivas, organizar fluxos de trabalho e transformar processos manuais em soluções mais eficientes. Tenho experiência com automações envolvendo dados, documentos, sistemas web e rotinas administrativas.

Meu perfil é fortemente orientado à **resolução de problemas**. Gosto de entender como um sistema funciona, identificar suas limitações e encontrar formas de melhorar sua estrutura, funcionamento e experiência de uso. Mais do que simplesmente programar, procuro compreender o problema antes de definir a solução.

Tenho interesse especial em:

• Desenvolvimento de software e aplicações multiplataforma

• Automação de processos e integração de sistemas

• Análise e arquitetura de soluções

• Inteligência artificial aplicada ao desenvolvimento

• Desenvolvimento Android e tecnologias mobile

• Python e automação de tarefas

• Sistemas e soluções para problemas do mundo real

• Aprendizado contínuo e novas tecnologias

Minha trajetória une **software, automação e análise**, com o objetivo de transformar ideias e necessidades reais em soluções funcionais, eficientes e escaláveis.
`,

  biographyTranslations: {
    en: `
I am a technology professional with a background in **Systems Analysis and Development (ADS)**, and I am currently pursuing technical training in **Industrial Automation**. My work brings together software development, process automation, and systems analysis.

I have hands-on experience developing **Android and cross-platform applications** with technologies such as **React Native, Python, and Android Studio**, as well as integrating services, data storage, APIs, and artificial intelligence features.

I also develop **process automation solutions** to reduce repetitive tasks, organize workflows, and turn manual processes into more efficient ones. My experience includes automation involving data, documents, web systems, and administrative routines.

My work is strongly focused on **problem-solving**. I enjoy understanding how systems work, identifying their limitations, and finding ways to improve their structure, operation, and user experience. Rather than simply writing code, I aim to understand the problem before defining a solution.

Areas of particular interest:

- Software development and cross-platform applications
- Process automation and systems integration
- Systems analysis and architecture
- Applied artificial intelligence
- Android development and mobile technologies
- Python and task automation
- Systems and solutions for real-world problems
- Continuous learning and emerging technologies

My path brings together **software, automation, and analysis** to turn ideas and real needs into functional, efficient, and scalable solutions.
`,
    es: `
Soy profesional del sector tecnológico, con formación en **Análisis y Desarrollo de Sistemas (ADS)**, y actualmente curso formación técnica en **Automatización Industrial**. Mi trayectoria combina desarrollo de software, automatización de procesos y análisis de sistemas.

Tengo experiencia práctica desarrollando **aplicaciones para Android y multiplataforma** con tecnologías como **React Native, Python y Android Studio**, además de integrar servicios, almacenamiento de datos, API y funciones de inteligencia artificial.

También desarrollo **soluciones de automatización de procesos** para reducir tareas repetitivas, organizar flujos de trabajo y convertir procesos manuales en soluciones más eficientes. Tengo experiencia con automatizaciones relacionadas con datos, documentos, sistemas web y rutinas administrativas.

Mi trabajo está muy orientado a la **resolución de problemas**. Me gusta entender cómo funcionan los sistemas, identificar sus limitaciones y encontrar formas de mejorar su estructura, funcionamiento y experiencia de usuario. Más que limitarme a programar, procuro comprender el problema antes de definir una solución.

Áreas de especial interés:

- Desarrollo de software y aplicaciones multiplataforma
- Automatización de procesos e integración de sistemas
- Análisis y arquitectura de sistemas
- Inteligencia artificial aplicada
- Desarrollo Android y tecnologías móviles
- Python y automatización de tareas
- Sistemas y soluciones para problemas del mundo real
- Aprendizaje continuo y nuevas tecnologías

Mi trayectoria une **software, automatización y análisis** para transformar ideas y necesidades reales en soluciones funcionales, eficientes y escalables.
`,
    de: `
Ich bin im Technologiebereich tätig und habe einen Hintergrund in **Systemanalyse und -entwicklung (ADS)**. Derzeit absolviere ich außerdem eine technische Ausbildung in **Industrieautomation**. Meine Arbeit verbindet Softwareentwicklung, Prozessautomatisierung und Systemanalyse.

Ich habe praktische Erfahrung mit der Entwicklung von **Android- und plattformübergreifenden Anwendungen** mit Technologien wie **React Native, Python und Android Studio** sowie mit der Integration von Diensten, Datenspeicherung, APIs und Funktionen künstlicher Intelligenz.

Außerdem entwickle ich **Lösungen zur Prozessautomatisierung**, um wiederkehrende Aufgaben zu reduzieren, Arbeitsabläufe zu organisieren und manuelle Prozesse effizienter zu gestalten. Meine Erfahrung umfasst Automatisierungen rund um Daten, Dokumente, Websysteme und Verwaltungsabläufe.

Im Mittelpunkt meiner Arbeit steht die **Problemlösung**. Ich beschäftige mich gern damit, wie Systeme funktionieren, erkenne ihre Grenzen und suche nach Möglichkeiten, ihre Struktur, Abläufe und Benutzererfahrung zu verbessern. Statt einfach nur zu programmieren, möchte ich das Problem verstehen, bevor ich eine Lösung festlege.

Besondere Interessengebiete:

- Softwareentwicklung und plattformübergreifende Anwendungen
- Prozessautomatisierung und Systemintegration
- Systemanalyse und Architektur
- Angewandte künstliche Intelligenz
- Android-Entwicklung und mobile Technologien
- Python und Aufgabenautomatisierung
- Systeme und Lösungen für reale Herausforderungen
- Kontinuierliches Lernen und neue Technologien

Mein Weg verbindet **Software, Automatisierung und Analyse**, um Ideen und konkrete Anforderungen in funktionale, effiziente und skalierbare Lösungen umzusetzen.
`,
    ru: `
Я специалист в сфере технологий с подготовкой в области **анализа и разработки систем (ADS)**. Сейчас я также прохожу техническое обучение по направлению **промышленной автоматизации**. Моя работа объединяет разработку программного обеспечения, автоматизацию процессов и системный анализ.

У меня есть практический опыт разработки **Android- и кроссплатформенных приложений** с использованием **React Native, Python и Android Studio**, а также интеграции сервисов, хранилищ данных, API и функций искусственного интеллекта.

Я также разрабатываю **решения для автоматизации процессов**, чтобы сокращать количество повторяющихся задач, упорядочивать рабочие процессы и делать ручные операции эффективнее. Мой опыт включает автоматизацию работы с данными и документами, веб-системами и административными задачами.

В основе моей работы лежит **решение задач**. Мне интересно разбираться в принципах работы систем, находить их ограничения и улучшать структуру, процессы и пользовательский опыт. Я стараюсь понять задачу до того, как выбрать решение, а не просто писать код.

Особенно меня интересуют:

- Разработка программного обеспечения и кроссплатформенных приложений
- Автоматизация процессов и интеграция систем
- Системный анализ и архитектура
- Практическое применение искусственного интеллекта
- Разработка для Android и мобильные технологии
- Python и автоматизация задач
- Системы и решения для реальных задач
- Постоянное обучение и новые технологии

Мой путь объединяет **разработку ПО, автоматизацию и анализ**, чтобы превращать идеи и реальные потребности в функциональные, эффективные и масштабируемые решения.
`,
    fr: `
Je travaille dans le domaine des technologies et j’ai une formation en **analyse et développement de systèmes (ADS)**. Je suis actuellement une formation technique en **automatisation industrielle**. Mon parcours associe développement logiciel, automatisation des processus et analyse des systèmes.

J’ai une expérience pratique du développement d’**applications Android et multiplateformes** avec des technologies comme **React Native, Python et Android Studio**, ainsi que de l’intégration de services, du stockage de données, d’API et de fonctionnalités d’intelligence artificielle.

Je développe également des **solutions d’automatisation des processus** pour réduire les tâches répétitives, organiser les flux de travail et rendre les opérations manuelles plus efficaces. Mon expérience couvre l’automatisation liée aux données, aux documents, aux systèmes web et aux activités administratives.

Mon travail est fortement orienté vers la **résolution de problèmes**. J’aime comprendre le fonctionnement des systèmes, repérer leurs limites et trouver des moyens d’améliorer leur structure, leurs processus et l’expérience utilisateur. Au-delà du code, je cherche à comprendre le problème avant de définir une solution.

Mes principaux centres d’intérêt :

- Développement logiciel et applications multiplateformes
- Automatisation des processus et intégration de systèmes
- Analyse et architecture des systèmes
- Intelligence artificielle appliquée
- Développement Android et technologies mobiles
- Python et automatisation des tâches
- Systèmes et solutions pour des problèmes concrets
- Apprentissage continu et nouvelles technologies

Mon parcours réunit **logiciel, automatisation et analyse** afin de transformer des idées et des besoins réels en solutions fonctionnelles, efficaces et évolutives.
`,
  },

  // Caminho relativo ./ garante funcionamento tanto na raiz quanto em subdiretórios (GitHub Pages e InfinityFree).
  photo: './images/foto-pessoal.jpeg',

  // Currículo em PDF. Salve o arquivo real em public/docs/curriculo-fernando-saldanha.pdf
  // e preencha `file` com './docs/curriculo-fernando-saldanha.pdf' para ativar o download direto.
  // Enquanto `file` estiver vazio, o botão oferece solicitação direta por e-mail sem gerar link quebrado.
  resume: {
    file: '',
    fileName: 'Curriculo-Fernando-Saldanha.pdf',
  },

  // Cada link usa { label, href }. Os rótulos também identificam os ícones;
  // para e-mail, href deve usar o protocolo mailto:.
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/NandoDev-lab' },
    {
      label: 'WhatsApp',
      href: `https://wa.me/5512996286354?text=${encodeURIComponent(
        'Me interessei pelo seu portfólio, pode me adicionar para uma conversa profissional?',
      )}`,
    },
  ],

  professionalLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dev-fernandosaldanha' },
    { label: 'E-mail', href: 'mailto:nandodeveloper1@gmail.com' },
  ],
}
