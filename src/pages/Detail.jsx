import { FaArrowLeft } from 'react-icons/fa'
import LinkButton from '../components/LinkButton'
import MediaPlaceholder from '../components/MediaPlaceholder'
import { useLanguage } from '../i18n/useLanguage.js'
import { getEbookTitle } from '../utils/catalog.js'

// Página de detalhes de e-books (publicações autorais).
// Projetos de software agora possuem sua página dedicada de Estudo de Caso em CaseStudy.jsx.
export default function Detail({ item, onBack, onFeedback }) {
  const { t, language } = useLanguage()
  const isBook = item.type === 'ebook'
  const title = isBook ? getEbookTitle(item, language) : item.name || item.title
  const fields = isBook
    ? [
        [t('author'), item.author],
        [t('category'), item.category],
        [t('format'), item.format],
        [t('availableAt'), item.platform || t('unpublished')],
      ]
    : [
        [t('category'), item.category],
        [t('platform'), item.platform],
        [t('labelStatus'), item.status],
        [t('version'), item.version],
        [t('size'), item.size],
        [t('updated'), item.updatedAt],
      ]

  return (
    <main className="detail-page">
      <button type="button" className="back-button" onClick={onBack}>
        <FaArrowLeft aria-hidden="true" />
        <span>{t('back')}</span>
      </button>
      <div className="detail-top">
        <MediaPlaceholder item={item} large label={title} />
        <div className="detail-intro">
          <span className="eyebrow">
            {isBook ? t('ebookLabel') : item.type === 'game' ? t('gameLabel') : t('appLabel')}
          </span>
          <h1>{title}</h1>
          <p className="lead">{isBook ? item.author : item.description || t('pendingDescription')}</p>
          <div className="detail-actions">
            {(isBook ? item.purchaseLink : item.download) && (
              <LinkButton href={isBook ? item.purchaseLink : item.download}>
                {isBook ? t('buy') : t('download')} <span>↗</span>
              </LinkButton>
            )}
            {!isBook && item.googlePlay && <LinkButton href={item.googlePlay}>Google Play</LinkButton>}
            {isBook && item.sample && <LinkButton href={item.sample}>{t('sample')}</LinkButton>}
            <button type="button" className="button ghost" onClick={onFeedback}>
              {t('share')} ↗
            </button>
          </div>
        </div>
      </div>
      <div className="detail-body">
        <div>
          <h2>{isBook ? t('synopsis') : t('aboutProject')}</h2>
          <p>{isBook ? item.synopsis || item.description || t('unavailable') : item.fullDescription || item.description || t('unavailable')}</p>
        </div>
        <aside>
          <h3>{t('information')}</h3>
          {fields.map(([label, value]) => (
            <div className="info-row" key={label}>
              <span>{label}</span>
              <strong>{value || t('pending')}</strong>
            </div>
          ))}
        </aside>
      </div>
    </main>
  )
}
