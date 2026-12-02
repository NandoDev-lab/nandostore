// Operações puras sobre os registros do portfólio e publicações.
// Não acessam React, DOM ou localStorage e retornam novos arrays ao filtrar ou ordenar.

// Unifica projetos de apps.js e demonstrações técnicas de projects.js para
// que todos participem da pesquisa, filtros de estágio e rotas de estudo de caso.
export const allProjects = (apps = [], accountingProjects = [], webProjects = []) => [
  ...apps,
  ...accountingProjects.map((item) => ({ type: 'project', stage: 'demonstration', ...item })),
  ...webProjects.map((item) => ({ type: 'project', stage: 'demonstration', ...item })),
]

export const allItems = (projects, ebooks) => [...projects, ...ebooks]

// Os e-books conservam o título original para pesquisa e dados editoriais;
// somente a apresentação escolhe a tradução do idioma ativo.
export const getEbookTitle = (item, language) => item.titleTranslations?.[language] || item.title

// Determina o estágio de maturidade do projeto com fallback seguro para registros legados.
export const getProjectStage = (item) => {
  if (item.stage) return item.stage
  if (item.status === 'Em construção') return 'in-development'
  if (item.googlePlay || item.download || item.website) return 'published'
  return 'demonstration'
}

// Chave de tradução singular para o selo de situação de cada projeto.
export const getStageLabelKey = (stage) => {
  switch (stage) {
    case 'published':
      return 'stagePublishedSingular'
    case 'in-development':
      return 'stageInDevelopmentSingular'
    case 'prototype':
      return 'stagePrototypeSingular'
    case 'demonstration':
      return 'stageDemonstrationSingular'
    default:
      return 'stageDemonstrationSingular'
  }
}

// Extrai recursivamente apenas strings de objetos e arrays para pesquisa textual
// limpa, evitando `[object Object]` em campos estruturados como `caseStudy`.
const collectSearchableStrings = (value) => {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(collectSearchableStrings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectSearchableStrings)
  return []
}

export const searchItems = (items, query) => {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return items

  return items.filter((item) => {
    const searchableText = collectSearchableStrings(item).join(' ').toLowerCase()
    return searchableText.includes(normalizedQuery)
  })
}

// Filtra projetos por estágio ('all', 'published', 'in-development', 'prototype', 'demonstration')
// mantendo compatibilidade caso algum caller filtre por tipo legado ('app', 'game').
export const filterApps = (projects, filter) => {
  if (filter === 'all') return projects
  if (filter === 'app' || filter === 'game' || filter === 'project') {
    return projects.filter((item) => item.type === filter)
  }
  return projects.filter((item) => getProjectStage(item) === filter)
}

// A data de edição tem prioridade sobre a data de criação. Datas vazias ficam
// depois das cadastradas para preservar a ordem original quando não há datas.
export const sortByRecent = (items) =>
  [...items].sort((first, second) => {
    const firstDate = first.updatedAt || first.createdAt
    const secondDate = second.updatedAt || second.createdAt
    if (!firstDate && !secondDate) return 0
    if (!firstDate) return 1
    if (!secondDate) return -1
    return new Date(secondDate) - new Date(firstDate)
  })
