import { useState } from 'react'
import { useLanguage } from '../i18n/useLanguage.js'

/**
 * Compartilha o portfólio ou um estudo de caso / e-book específico.
 * Usa Web Share API quando disponível e faz fallback para copiar a URL.
 */
export default function FeedbackModal({ item, open, onClose }) {
  const { t } = useLanguage()
  const [shared, setShared] = useState(false)
  if (!open) return null

  const isProject = item && item.type !== 'ebook'
  const title = item ? item.name || item.title : 'NandoStore'
  const routePrefix = isProject ? 'project' : 'ebook'
  const url = item
    ? `${window.location.origin}${window.location.pathname}#/${routePrefix}/${item.id}`
    : window.location.href

  const share = async () => {
    const shareData = { title, text: t(isProject ? 'shareAppText' : 'shareSiteText'), url }
    if (navigator.share) {
      await navigator.share(shareData).catch(() => {})
    } else {
      await navigator.clipboard?.writeText(url)
      setShared(true)
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section className="feedback-modal" role="dialog" aria-modal="true" aria-labelledby="feedback-title">
        <button type="button" className="modal-close" onClick={onClose} aria-label={t('close')}>
          ×
        </button>
        <span className="eyebrow">{t('feedbackEyebrow')}</span>
        <h2 id="feedback-title">{item ? t('feedbackAppTitle') : t('feedbackTitle')}</h2>
        <p>{item ? t('feedbackAppDescription').replace('{name}', title) : t('feedbackDescription')}</p>
        <div className="feedback-actions">
          {isProject && item.googlePlay ? (
            <a className="button primary" href={item.googlePlay} target="_blank" rel="noreferrer" onClick={onClose}>
              {t('rateApp')} <span>↗</span>
            </a>
          ) : (
            <button type="button" className="button primary" onClick={onClose}>
              {t('positiveRating')} <span>♥</span>
            </button>
          )}
          <button type="button" className="button secondary" onClick={share}>
            {shared ? t('copied') : t('share')} <span>↗</span>
          </button>
        </div>
        <button type="button" className="modal-later" onClick={onClose}>
          {t('maybeLater')}
        </button>
      </section>
    </div>
  )
}
