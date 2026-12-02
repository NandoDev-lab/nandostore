import EbookCard from '../components/EbookCard'
import ProductCard from '../components/ProductCard'
import Section from '../components/Section'
import { searchItems } from '../utils/catalog'
import { useLanguage } from '../i18n/useLanguage.js'

// Pesquisa global unificando projetos (incluindo campos de estudo de caso e
// tecnologias) e publicações (e-books com títulos traduzidos).
export default function SearchResults({ items, query, onOpen }) {
  const { t } = useLanguage()
  const results = searchItems(items, query)
  const projectResults = results.filter((item) => item.type !== 'ebook')
  const ebookResults = results.filter((item) => item.type === 'ebook')

  return (
    <Section title={`${t('resultsFor')} “${query}”`} kicker={t('searchLabel')}>
      {results.length > 0 ? (
        <div className="search-results-groups">
          {projectResults.length > 0 && (
            <div className="home-catalog-group">
              <h3>{t('projectsNav')}</h3>
              <div className="case-study-grid">
                {projectResults.map((item) => (
                  <ProductCard key={item.id} item={item} onOpen={onOpen} />
                ))}
              </div>
            </div>
          )}
          {ebookResults.length > 0 && (
            <div className="home-catalog-group">
              <h3>{t('ebooks')}</h3>
              <div className="product-grid">
                {ebookResults.map((item) => (
                  <EbookCard key={item.id} item={item} onOpen={onOpen} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="empty-state">
          <span>⌕</span>
          <h3>{t('nothing')}</h3>
          <p>{t('tryAnother')}</p>
        </div>
      )}
    </Section>
  )
}
