import { useState } from 'react'
import { projectStages } from '../data/projects'
import { filterApps, sortByRecent } from '../utils/catalog'
import EbookCard from '../components/EbookCard'
import ProductCard from '../components/ProductCard'
import { useLanguage } from '../i18n/useLanguage.js'

// `type` seleciona o catálogo de publicações (ebooks) ou o portfólio completo
// de projetos (com filtro por estágio: publicados, em desenvolvimento, protótipos e demonstrações).
export default function Catalog({ type, apps, ebooks, onOpen }) {
  const { t } = useLanguage()
  const [filter, setFilter] = useState('all')
  const isEbooks = type === 'ebooks'
  const orderedProjects = sortByRecent(apps)
  const list = isEbooks ? ebooks : filterApps(orderedProjects, filter)

  return (
    <main className="catalog-page">
      <div className="page-intro">
        <span className="eyebrow">{isEbooks ? t('readings') : t('projects')}</span>
        <h1>{isEbooks ? t('ebooks') : t('projectsNav')}</h1>
        <p>{isEbooks ? t('readingDescription') : t('projectDescription')}</p>
      </div>

      {!isEbooks && (
        <div className="filter-row" role="tablist" aria-label={t('projects')}>
          {projectStages.map((stage) => {
            const count = filterApps(orderedProjects, stage.id).length
            return (
              <button
                type="button"
                role="tab"
                aria-selected={filter === stage.id}
                className={filter === stage.id ? 'filter active' : 'filter'}
                key={stage.id}
                onClick={() => setFilter(stage.id)}
              >
                <span>{t(stage.translationKey)}</span>
                <span className="filter-count">{count}</span>
              </button>
            )
          })}
        </div>
      )}

      {list.length > 0 ? (
        <div className={isEbooks ? 'product-grid catalog-grid' : 'case-study-grid catalog-grid'}>
          {list.map((item) =>
            isEbooks ? (
              <EbookCard key={item.id} item={item} onOpen={onOpen} />
            ) : (
              <ProductCard key={item.id} item={item} onOpen={onOpen} />
            ),
          )}
        </div>
      ) : (
        <div className="empty-stage-box catalog-empty">
          <strong>{t('noProjectsInStage')}</strong>
          <p>{t('noProjectsInStageHint')}</p>
        </div>
      )}
    </main>
  )
}
