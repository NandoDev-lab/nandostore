import { useEffect, useState } from 'react'
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaCodeBranch,
  FaCogs,
  FaDatabase,
  FaExternalLinkAlt,
  FaFlask,
  FaGithub,
  FaGooglePlay,
  FaLayerGroup,
  FaLightbulb,
  FaListUl,
  FaPlayCircle,
  FaRobot,
  FaSearch,
  FaShareAlt,
  FaShieldAlt,
  FaTimes,
} from 'react-icons/fa'
import MediaPlaceholder from '../components/MediaPlaceholder'
import { useLanguage } from '../i18n/useLanguage.js'
import { getProjectStage, getStageLabelKey } from '../utils/catalog'

const emptyCaseStudy = {
  problem: '',
  solutionConception: '',
  requirements: { functional: [], businessRules: [] },
  architecture: { stack: [], structure: '', integrations: [], database: '', technicalDecisions: '' },
  development: { summary: '', challenges: [], aiAssistance: '' },
  testing: { approach: '', findings: [], fixes: [] },
  results: { demoVideos: [], highlights: [], technicalDemos: [] },
  competenciesDemonstrated: [],
}

function PreparedNotice({ text }) {
  return (
    <div className="cs-prepared">
      <span className="cs-prepared-dot" aria-hidden="true" />
      <p>{text}</p>
    </div>
  )
}

function getYoutubeEmbedUrl(url) {
  if (!url) return null
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '')
      return id ? `https://www.youtube.com/embed/${id}` : null
    }
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v')
      return id ? `https://www.youtube.com/embed/${id}` : null
    }
  } catch {
    return null
  }
  return null
}

// Página de Estudo de Caso individual para cada projeto de software.
// Estruturada nas 8 etapas que evidenciam análise, arquitetura, implementação,
// testes, resultado demonstrável e competências comprovadas.
export default function CaseStudy({ item, projects = [], onBack, onOpen, onFeedback }) {
  const { t } = useLanguage()
  const [lightboxImage, setLightboxImage] = useState(null)

  useEffect(() => {
    if (!lightboxImage) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxImage(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxImage])

  const cs = {
    ...emptyCaseStudy,
    ...(item.caseStudy || {}),
    requirements: { ...emptyCaseStudy.requirements, ...(item.caseStudy?.requirements || {}) },
    architecture: { ...emptyCaseStudy.architecture, ...(item.caseStudy?.architecture || {}) },
    development: { ...emptyCaseStudy.development, ...(item.caseStudy?.development || {}) },
    testing: { ...emptyCaseStudy.testing, ...(item.caseStudy?.testing || {}) },
    results: { ...emptyCaseStudy.results, ...(item.caseStudy?.results || {}) },
  }

  const isGame = item.type === 'game'
  const cs1Heading = isGame ? t('cs1TitleGame') : t('cs1Title')
  const stage = getProjectStage(item)
  const stageLabel = t(getStageLabelKey(stage))
  const combinedStack = Array.from(new Set([...(cs.architecture.stack || []), ...(item.technologies || [])])).filter(Boolean)
  const repoUrl = item.github || item.repository
  const demoUrl = item.website || item.demo
  const screenshots = item.screenshots || []
  const otherProjects = projects.filter((project) => project.id !== item.id).slice(0, 3)

  const sectionAnchors = [
    { id: 'cs-problem', label: cs1Heading },
    { id: 'cs-conception', label: t('cs2Title') },
    { id: 'cs-requirements', label: t('cs3Title') },
    { id: 'cs-architecture', label: t('cs4Title') },
    { id: 'cs-development', label: t('cs5Title') },
    { id: 'cs-testing', label: t('cs6Title') },
    { id: 'cs-results', label: t('cs7Title') },
    { id: 'cs-competencies', label: t('cs8Title') },
  ]

  // Usa scrollIntoView em vez de alterar window.location.hash para preservar o roteamento por hash.
  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const technicalMeta = [
    [t('csStageLabel'), stageLabel],
    [t('platform'), item.platform],
    [t('category'), item.category],
    [t('version'), item.version],
    [t('size'), item.size],
    [t('updated'), item.updatedAt],
  ]

  const problemText = cs.problem || item.problemSummary
  const conceptionText = cs.solutionConception || item.solutionSummary

  return (
    <main className="case-study-page">
      <div className="case-study-topbar">
        <button type="button" className="back-button" onClick={onBack}>
          <FaArrowLeft aria-hidden="true" />
          <span>{t('backToProjects')}</span>
        </button>
      </div>

      <header className="case-study-hero">
        <div className="case-study-media">
          <MediaPlaceholder item={item} large label={item.name} />
        </div>

        <div className="case-study-intro">
          <div className="case-study-badges">
            <span className="eyebrow">{t('caseStudyEyebrow')}</span>
            <span className={`stage-badge stage-${stage}`}>{stageLabel}</span>
            {stage === 'in-development' && <span className="meta-pill">{t('comingSoonBadge')}</span>}
            {item.platform && <span className="meta-pill">{item.platform}</span>}
          </div>

          <h1>{item.name}</h1>

          <p className="lead">{item.description || item.problemSummary || t('pendingDescription')}</p>

          {combinedStack.length > 0 && (
            <div className="tech-chips" aria-label={t('labelTechnologies')}>
              {combinedStack.map((tech) => (
                <span className="tech-chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="detail-actions">
            {item.googlePlay && (
              <a className="button primary" href={item.googlePlay} target="_blank" rel="noreferrer">
                <FaGooglePlay aria-hidden="true" />
                <span>Google Play</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {repoUrl && (
              <a className="button secondary" href={repoUrl} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden="true" />
                <span>{t('repository')}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {demoUrl && (
              <a className="button secondary" href={demoUrl} target="_blank" rel="noreferrer">
                <FaExternalLinkAlt aria-hidden="true" />
                <span>{t('csWebsite')}</span>
              </a>
            )}
            {item.download && (
              <a className="button secondary" href={item.download} target="_blank" rel="noreferrer">
                <span>{t('download')}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <button type="button" className="button ghost" onClick={onFeedback}>
              <FaShareAlt aria-hidden="true" />
              <span>{t('share')}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="case-study-layout">
        <aside className="case-study-aside" aria-label={t('caseStudyIndex')}>
          <div className="aside-card">
            <h3>{t('caseStudyIndex')}</h3>
            <nav className="cs-toc">
              {sectionAnchors.map((section) => (
                <button key={section.id} type="button" onClick={() => scrollToSection(section.id)}>
                  {section.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="aside-card">
            <h3>{t('information')}</h3>
            {technicalMeta.map(([label, value]) => (
              <div className="info-row" key={label}>
                <span>{label}</span>
                <strong>{value || t('pending')}</strong>
              </div>
            ))}
          </div>
        </aside>

        <div className="case-study-content">
          {/* 1. O problema identificado */}
          <section id="cs-problem" className="cs-section">
            <div className="cs-section-head">
              <span className="cs-icon" aria-hidden="true">
                <FaSearch />
              </span>
              <h2>{cs1Heading}</h2>
            </div>
            {problemText ? <p className="cs-paragraph">{problemText}</p> : <PreparedNotice text={t('caseStudyPrepared')} />}
          </section>

          {/* 2. A concepção da solução */}
          <section id="cs-conception" className="cs-section">
            <div className="cs-section-head">
              <span className="cs-icon" aria-hidden="true">
                <FaLightbulb />
              </span>
              <h2>{t('cs2Title')}</h2>
            </div>
            {conceptionText ? (
              <p className="cs-paragraph">{conceptionText}</p>
            ) : (
              <PreparedNotice text={t('caseStudyPrepared')} />
            )}
            {item.fullDescription && (
              <div className="cs-subblock">
                <h3>{t('csOriginalListing')}</h3>
                <p className="cs-prewrap">{item.fullDescription}</p>
              </div>
            )}
          </section>

          {/* 3. Levantamento de requisitos */}
          <section id="cs-requirements" className="cs-section">
            <div className="cs-section-head">
              <span className="cs-icon" aria-hidden="true">
                <FaListUl />
              </span>
              <h2>{t('cs3Title')}</h2>
            </div>
            <div className="cs-two-col">
              <div className="cs-panel">
                <h3>{t('csFunctionalReqs')}</h3>
                {cs.requirements.functional.length > 0 ? (
                  <ul className="cs-checklist">
                    {cs.requirements.functional.map((req) => (
                      <li key={req}>
                        <FaCheckCircle aria-hidden="true" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>

              <div className="cs-panel">
                <h3>{t('csBusinessRules')}</h3>
                {cs.requirements.businessRules.length > 0 ? (
                  <ul className="cs-checklist">
                    {cs.requirements.businessRules.map((rule) => (
                      <li key={rule}>
                        <FaShieldAlt aria-hidden="true" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>
            </div>
          </section>

          {/* 4. Arquitetura e tecnologias */}
          <section id="cs-architecture" className="cs-section">
            <div className="cs-section-head">
              <span className="cs-icon" aria-hidden="true">
                <FaLayerGroup />
              </span>
              <h2>{t('cs4Title')}</h2>
            </div>
            <div className="cs-arch-grid">
              <div className="cs-panel">
                <h3>{t('csStack')}</h3>
                {combinedStack.length > 0 ? (
                  <div className="tech-chips">
                    {combinedStack.map((tech) => (
                      <span className="tech-chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>

              <div className="cs-panel">
                <h3>
                  <FaDatabase aria-hidden="true" /> {t('csDatabase')}
                </h3>
                {cs.architecture.database ? (
                  <p className="cs-panel-text">{cs.architecture.database}</p>
                ) : (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>

              <div className="cs-panel">
                <h3>{t('csIntegrations')}</h3>
                {cs.architecture.integrations.length > 0 ? (
                  <ul className="cs-bullet-list">
                    {cs.architecture.integrations.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                ) : (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>

              <div className="cs-panel">
                <h3>{t('csStructure')}</h3>
                {cs.architecture.structure ? (
                  <p className="cs-panel-text">{cs.architecture.structure}</p>
                ) : (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>
            </div>

            <div className="cs-panel cs-panel-full">
              <h3>{t('csTechnicalDecisions')}</h3>
              {cs.architecture.technicalDecisions ? (
                <p className="cs-panel-text">{cs.architecture.technicalDecisions}</p>
              ) : (
                <PreparedNotice text={t('caseStudyPrepared')} />
              )}
            </div>
          </section>

          {/* 5. Processo de desenvolvimento */}
          <section id="cs-development" className="cs-section">
            <div className="cs-section-head">
              <span className="cs-icon" aria-hidden="true">
                <FaCodeBranch />
              </span>
              <h2>{t('cs5Title')}</h2>
            </div>

            <div className="cs-subblock">
              <h3>{t('csDevSummary')}</h3>
              {cs.development.summary ? (
                <p className="cs-paragraph">{cs.development.summary}</p>
              ) : (
                <PreparedNotice text={t('caseStudyPrepared')} />
              )}
            </div>

            <div className="cs-subblock">
              <h3>{t('csChallenges')}</h3>
              {cs.development.challenges.length > 0 ? (
                <ul className="cs-bullet-list">
                  {cs.development.challenges.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
                  ))}
                </ul>
              ) : (
                <PreparedNotice text={t('caseStudyPrepared')} />
              )}
            </div>

            <div className="cs-ai-callout">
              <div className="cs-ai-head">
                <FaRobot aria-hidden="true" />
                <h3>{t('csAiSupport')}</h3>
              </div>
              <p className="cs-ai-note">{t('csAiNote')}</p>
              {cs.development.aiAssistance ? (
                <p className="cs-panel-text">{cs.development.aiAssistance}</p>
              ) : (
                <PreparedNotice text={t('caseStudyPrepared')} />
              )}
            </div>
          </section>

          {/* 6. Testes e validação */}
          <section id="cs-testing" className="cs-section">
            <div className="cs-section-head">
              <span className="cs-icon" aria-hidden="true">
                <FaFlask />
              </span>
              <h2>{t('cs6Title')}</h2>
            </div>

            <div className="cs-subblock">
              <h3>{t('csTestingApproach')}</h3>
              {cs.testing.approach ? (
                <p className="cs-paragraph">{cs.testing.approach}</p>
              ) : (
                <PreparedNotice text={t('caseStudyPrepared')} />
              )}
            </div>

            <div className="cs-two-col">
              <div className="cs-panel">
                <h3>{t('csTestingFindings')}</h3>
                {cs.testing.findings.length > 0 ? (
                  <ul className="cs-bullet-list">
                    {cs.testing.findings.map((finding) => (
                      <li key={finding}>{finding}</li>
                    ))}
                  </ul>
                ) : (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>

              <div className="cs-panel">
                <h3>{t('csTestingFixes')}</h3>
                {cs.testing.fixes.length > 0 ? (
                  <ul className="cs-bullet-list">
                    {cs.testing.fixes.map((fix) => (
                      <li key={fix}>{fix}</li>
                    ))}
                  </ul>
                ) : (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>
            </div>
          </section>

          {/* 7. Resultado e demonstração */}
          <section id="cs-results" className="cs-section">
            <div className="cs-section-head">
              <span className="cs-icon" aria-hidden="true">
                <FaPlayCircle />
              </span>
              <h2>{t('cs7Title')}</h2>
            </div>

            {cs.results.highlights.length > 0 && (
              <div className="cs-subblock">
                <h3>{t('csHighlights')}</h3>
                <ul className="cs-checklist">
                  {cs.results.highlights.map((highlight) => (
                    <li key={highlight}>
                      <FaCheckCircle aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {demoUrl && item.embeddable !== false && (
              <div className="cs-subblock">
                <h3>{t('livePreview')}</h3>
                <div className="iframe-preview-shell iframe-preview-shell-lg">
                  <div className="iframe-preview-bar">
                    <span className="iframe-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="iframe-url" title={demoUrl}>
                      {demoUrl}
                    </span>
                    <a
                      className="iframe-open-link"
                      href={demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t('openSite')} — ${item.name}`}
                      title={t('openSite')}
                    >
                      <FaExternalLinkAlt aria-hidden="true" />
                    </a>
                  </div>
                  <div className="iframe-preview-viewport iframe-preview-viewport-lg">
                    <iframe
                      className="iframe-preview-frame"
                      src={demoUrl}
                      title={`${t('livePreview')} — ${item.name}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="cs-subblock">
              <h3>{t('csDemoVideos')}</h3>
              {cs.results.demoVideos.length > 0 ? (
                <div className="cs-video-grid">
                  {cs.results.demoVideos.map((video) => {
                    const videoUrl = typeof video === 'string' ? video : video.url
                    const videoTitle = typeof video === 'string' ? item.name : video.title || item.name
                    const embedUrl = getYoutubeEmbedUrl(videoUrl)
                    const isNativeVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoUrl)

                    return (
                      <div className="cs-video-card" key={videoUrl}>
                        {embedUrl ? (
                          <div className="cs-video-frame">
                            <iframe
                              src={embedUrl}
                              title={videoTitle}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        ) : isNativeVideo ? (
                          <video className="cs-native-video" controls preload="metadata" src={videoUrl} />
                        ) : (
                          <a className="button secondary" href={videoUrl} target="_blank" rel="noreferrer">
                            <FaPlayCircle aria-hidden="true" />
                            <span>{videoTitle}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        <span className="cs-video-caption">{videoTitle}</span>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="media-empty-slot">{t('csDemoVideosPending')}</div>
              )}
            </div>

            <div className="cs-subblock">
              <h3>{t('screenshots')}</h3>
              {screenshots.length > 0 ? (
                <div className="screenshot-gallery">
                  {screenshots.map((image, idx) => (
                    <button
                      type="button"
                      className="screenshot-thumb"
                      key={image}
                      onClick={() => setLightboxImage({ src: image, alt: `${item.name} — ${idx + 1}` })}
                    >
                      <img src={image} alt={`${item.name} — ${idx + 1}`} loading="lazy" />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="media-empty-slot">{t('screenshotsPending')}</div>
              )}
            </div>

            {cs.results.technicalDemos.length > 0 && (
              <div className="cs-subblock">
                <h3>{t('csTechnicalDemos')}</h3>
                <div className="detail-actions">
                  {cs.results.technicalDemos.map((demo) => (
                    <a
                      className="button secondary"
                      key={demo.url || demo}
                      href={demo.url || demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaExternalLinkAlt aria-hidden="true" />
                      <span>{demo.label || t('demo')}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="cs-subblock">
              <h3>{t('csLinks')}</h3>
              <div className="detail-actions">
                {item.googlePlay && (
                  <a className="button primary" href={item.googlePlay} target="_blank" rel="noreferrer">
                    <FaGooglePlay aria-hidden="true" />
                    <span>Google Play</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {repoUrl && (
                  <a className="button secondary" href={repoUrl} target="_blank" rel="noreferrer">
                    <FaGithub aria-hidden="true" />
                    <span>{t('repository')}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {demoUrl && (
                  <a className="button secondary" href={demoUrl} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt aria-hidden="true" />
                    <span>{t('csWebsite')}</span>
                  </a>
                )}
                {item.download && (
                  <a className="button secondary" href={item.download} target="_blank" rel="noreferrer">
                    <span>{t('download')}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {!item.googlePlay && !repoUrl && !demoUrl && !item.download && (
                  <PreparedNotice text={t('caseStudyPrepared')} />
                )}
              </div>
            </div>
          </section>

          {/* 8. O que esse projeto demonstra */}
          <section id="cs-competencies" className="cs-section cs-section-highlight">
            <div className="cs-section-head">
              <span className="cs-icon" aria-hidden="true">
                <FaCogs />
              </span>
              <h2>{t('cs8Title')}</h2>
            </div>
            {cs.competenciesDemonstrated.length > 0 ? (
              <div className="cs-competency-grid">
                {cs.competenciesDemonstrated.map((comp) => (
                  <div className="cs-competency-item" key={comp}>
                    <FaCheckCircle aria-hidden="true" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            ) : (
              <PreparedNotice text={t('caseStudyPrepared')} />
            )}
          </section>
        </div>
      </div>

      {otherProjects.length > 0 && (
        <section className="cs-next-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t('featuredProjectsEyebrow')}</span>
              <h2>{t('csOtherProjects')}</h2>
            </div>
          </div>
          <div className="cs-other-grid">
            {otherProjects.map((project) => {
              const projStage = getProjectStage(project)
              return (
                <button
                  type="button"
                  key={project.id}
                  className="cs-other-card"
                  onClick={() => onOpen(project)}
                >
                  <div className="cs-other-head">
                    <span className={`stage-badge stage-${projStage}`}>{t(getStageLabelKey(projStage))}</span>
                    <FaArrowRight aria-hidden="true" />
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.solutionSummary || project.description || t('pendingDescription')}</p>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {lightboxImage && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          onMouseDown={(event) => event.target === event.currentTarget && setLightboxImage(null)}
        >
          <div className="lightbox-dialog">
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxImage(null)}
              aria-label={t('csLightboxClose')}
            >
              <FaTimes aria-hidden="true" />
            </button>
            <img src={lightboxImage.src} alt={lightboxImage.alt} />
          </div>
        </div>
      )}
    </main>
  )
}
