import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import { useLanguage } from '../i18n/useLanguage.js'
import { getProjectStage, getStageLabelKey } from '../utils/catalog'

const formatDisplayUrl = (url) => {
  try {
    const parsed = new URL(url)
    return `${parsed.host}${parsed.pathname === '/' ? '' : parsed.pathname}`
  } catch {
    return url
  }
}

// Recebe listas de demonstrações técnicas de src/data/projects.js.
// Mantém o estado vazio orientativo até existirem projetos reais cadastrados;
// quando preenchida, cada entrada também pode abrir seu estudo de caso via `onOpen`
// e, quando `enableIframePreview` está ativo, exibe o site publicado em iframe.
export default function ProjectShowcase({
  eyebrow,
  title,
  description,
  projects,
  icon,
  onOpen,
  emptyTitle,
  emptyMessage,
  enableIframePreview = false,
  wide = false,
}) {
  const { t } = useLanguage()

  return (
    <section className={`project-showcase ${wide ? 'project-showcase-wide' : ''}`.trim()}>
      <div className="showcase-heading">
        <div className="showcase-icon" aria-hidden="true">
          {icon}
        </div>
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>

      {projects.length > 0 ? (
        <div className={`showcase-grid ${enableIframePreview ? 'showcase-grid-iframes' : ''}`.trim()}>
          {projects.map((project) => {
            const stage = getProjectStage(project)
            const previewUrl = project.demo || project.website
            const showIframe = enableIframePreview && Boolean(previewUrl) && project.embeddable !== false

            return (
              <article className={`showcase-card ${showIframe ? 'showcase-card-iframe' : ''}`.trim()} key={project.id}>
                {showIframe && (
                  <div className="iframe-preview-shell">
                    <div className="iframe-preview-bar">
                      <span className="iframe-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="iframe-url" title={previewUrl}>
                        {formatDisplayUrl(previewUrl)}
                      </span>
                      <a
                        className="iframe-open-link"
                        href={previewUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${t('openSite')} — ${project.name}`}
                        title={t('openSite')}
                      >
                        <FaExternalLinkAlt aria-hidden="true" />
                      </a>
                    </div>
                    <div className="iframe-preview-viewport">
                      <iframe
                        className="iframe-preview-frame"
                        src={previewUrl}
                        title={`${t('livePreview')} — ${project.name}`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                      />
                    </div>
                  </div>
                )}

                <div className="showcase-card-body">
                  <div className="showcase-card-top">
                    <span className={`stage-badge stage-${stage}`}>{t(getStageLabelKey(stage))}</span>
                    <span>{project.technologies?.join(' · ') || t('techPending')}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.solutionSummary || project.description || t('pendingDescription')}</p>
                  <div className="showcase-links">
                    {onOpen && (
                      <button
                        type="button"
                        className="text-button"
                        onClick={() => onOpen({ type: 'project', stage, ...project })}
                      >
                        {t('knowProject')} <FaArrowRight aria-hidden="true" />
                      </button>
                    )}
                    {previewUrl && (
                      <a href={previewUrl} target="_blank" rel="noreferrer">
                        {t('openSite')} ↗
                      </a>
                    )}
                    {project.repository && (
                      <a href={project.repository} target="_blank" rel="noreferrer">
                        {t('repository')} ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="showcase-empty">
          <strong>{emptyTitle || t('emptyShowcase')}</strong>
          <span>
            {emptyMessage || (
              <>
                {t('addProjects')} <code>src/data/projects.js</code>.
              </>
            )}
          </span>
        </div>
      )}
    </section>
  )
}
