import { useState } from 'react'
import {
  FaArrowRight,
  FaBookOpen,
  FaClipboardList,
  FaCode,
  FaCogs,
  FaDatabase,
  FaEnvelope,
  FaFileDownload,
  FaFlask,
  FaGithub,
  FaGraduationCap,
  FaLayerGroup,
  FaLightbulb,
  FaLinkedinIn,
  FaMobileAlt,
  FaPlug,
  FaProjectDiagram,
  FaRobot,
  FaRocket,
  FaSearch,
  FaVial,
  FaWhatsapp,
} from 'react-icons/fa'
import ProductCard from '../components/ProductCard'
import ProjectShowcase from '../components/ProjectShowcase'
import Section from '../components/Section'
import { profile } from '../data/profile'
import {
  accountingAutomationProjects,
  competencyAreas,
  developmentProcess,
  githubWebsiteProjects,
  projectStages,
} from '../data/projects'
import { useLanguage } from '../i18n/useLanguage.js'
import { filterApps, getEbookTitle, getProjectStage, getStageLabelKey, sortByRecent } from '../utils/catalog'

const processIcons = {
  need: FaSearch,
  analysis: FaProjectDiagram,
  requirements: FaClipboardList,
  conception: FaLightbulb,
  architecture: FaCogs,
  testing: FaVial,
  delivery: FaRocket,
}

const competencyIcons = {
  'software-dev': FaCode,
  'android-dev': FaMobileAlt,
  'web-dev': FaLayerGroup,
  automation: FaCogs,
  'systems-analysis': FaProjectDiagram,
  'solution-architecture': FaClipboardList,
  'api-integration': FaPlug,
  'ai-dev': FaRobot,
  databases: FaDatabase,
  'testing-validation': FaFlask,
}

const contactIcons = {
  LinkedIn: FaLinkedinIn,
  GitHub: FaGithub,
  'E-mail': FaEnvelope,
  WhatsApp: FaWhatsapp,
}

// Página inicial estruturada como vitrine profissional de engenharia de software:
// A. Hero | B. Processo (7 etapas) | C. Projetos em destaque | D. Competências
// E. Sobre o profissional | F. Contato e redes + acesso preservado a E-books.
export default function Home({ projects, ebooks, bannerBook, onOpen, onNavigate }) {
  const { t, language } = useLanguage()
  const [stageFilter, setStageFilter] = useState('all')

  const githubLink = profile.socialLinks.find((link) => link.label === 'GitHub')?.href
  const linkedinLink = profile.professionalLinks.find((link) => link.label === 'LinkedIn')?.href
  const whatsappLink = profile.socialLinks.find((link) => link.label === 'WhatsApp')?.href
  const emailLink = profile.professionalLinks.find((link) => link.label === 'E-mail')?.href
  const hasResumeFile = Boolean(profile.resume?.file)
  const resumeHref = hasResumeFile
    ? profile.resume.file
    : emailLink
      ? `${emailLink}?subject=${encodeURIComponent(t('resumeEmailSubject'))}`
      : ''
  const resumeButtonLabel = hasResumeFile ? t('downloadResume') : t('requestResume')

  const orderedProjects = sortByRecent(projects)
  const filteredProjects = filterApps(orderedProjects, stageFilter)
  const publishedProjects = orderedProjects.filter((item) => getProjectStage(item) === 'published')
  const buildingProjects = orderedProjects.filter((item) => getProjectStage(item) === 'in-development')

  const projectsById = Object.fromEntries(orderedProjects.map((project) => [project.id, project]))

  const contactChannels = [
    ...profile.professionalLinks.filter((l) => l.label === 'LinkedIn'),
    ...profile.socialLinks.filter((l) => l.label === 'GitHub'),
    ...profile.professionalLinks.filter((l) => l.label === 'E-mail'),
    ...profile.socialLinks.filter((l) => l.label === 'WhatsApp'),
  ]

  const scrollToProjects = () => {
    const el = document.getElementById('projetos-destaque')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="home-page">
      {/* A. HERO — APRESENTAÇÃO PROFISSIONAL */}
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">{t('portfolioEyebrow')}</span>
          <h1>
            {t('heroHeadlineStart')} <em>{t('heroHeadlineAccent')}</em>
          </h1>
          <p className="hero-thesis">{t('heroThesis')}</p>
          <p className="hero-subtitle">{t('heroSubtitle')}</p>

          <div className="hero-actions">
            <button type="button" className="button primary" onClick={scrollToProjects}>
              <span>{t('ctaProjects')}</span>
              <FaArrowRight aria-hidden="true" />
            </button>
            <button type="button" className="button secondary" onClick={() => onNavigate('about')}>
              <span>{t('ctaTrajectory')}</span>
            </button>
            {githubLink && (
              <a className="button ghost" href={githubLink} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {linkedinLink && (
              <a className="button ghost" href={linkedinLink} target="_blank" rel="noreferrer">
                <FaLinkedinIn aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>

          <div className="hero-direct-bar" aria-label={t('directContactLabel')}>
            <span className="direct-bar-label">{t('directContactLabel')}</span>
            <div className="direct-bar-actions">
              {whatsappLink && (
                <a className="direct-pill direct-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer">
                  <FaWhatsapp aria-hidden="true" />
                  <span>{t('talkWhatsapp')}</span>
                </a>
              )}
              {emailLink && (
                <a className="direct-pill direct-email" href={emailLink}>
                  <FaEnvelope aria-hidden="true" />
                  <span>{t('sendEmail')}</span>
                </a>
              )}
              {resumeHref && (
                <a
                  className="direct-pill direct-resume"
                  href={resumeHref}
                  download={hasResumeFile ? profile.resume.fileName : undefined}
                >
                  <FaFileDownload aria-hidden="true" />
                  <span>{resumeButtonLabel}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <aside className="hero-panel" aria-label={t('heroMetricsTitle')}>
          <div className="hero-panel-header">
            <span className="eyebrow">{t('heroMetricsTitle')}</span>
            <span className="hero-panel-badge">{profile.name}</span>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>{String(publishedProjects.length).padStart(2, '0')}</strong>
              <span>{t('heroPublishedLabel')}</span>
            </div>
            <div className="hero-stat">
              <strong>{String(buildingProjects.length).padStart(2, '0')}</strong>
              <span>{t('heroBuildingLabel')}</span>
            </div>
            <div className="hero-stat">
              <strong>{String(orderedProjects.length).padStart(2, '0')}</strong>
              <span>{t('heroCaseStudiesLabel')}</span>
            </div>
          </div>

          <div className="hero-case-list">
            <span className="hero-case-heading">{t('heroQuickAccess')}</span>
            {orderedProjects.slice(0, 4).map((project) => {
              const stage = getProjectStage(project)
              return (
                <button
                  type="button"
                  key={project.id}
                  className="hero-case-item"
                  onClick={() => onOpen(project)}
                >
                  <div className="hero-case-info">
                    <strong>{project.name}</strong>
                    <span>{project.platform || t('project')}</span>
                  </div>
                  <div className="hero-case-right">
                    <span className={`stage-dot stage-dot-${stage}`} aria-hidden="true" />
                    <small>{t(getStageLabelKey(stage))}</small>
                    <FaArrowRight aria-hidden="true" />
                  </div>
                </button>
              )
            })}
          </div>
        </aside>
      </section>

      {/* B. COMO EU TRANSFORMO IDEIAS EM SOLUÇÕES */}
      <Section
        id="processo"
        kicker={t('processEyebrow')}
        title={t('processTitle')}
        subtitle={t('processSubtitle')}
      >
        <ol className="process-grid">
          {developmentProcess.map((item) => {
            const StepIcon = processIcons[item.id]
            return (
              <li className="process-card" key={item.id}>
                <div className="process-card-top">
                  <span className="process-step-num">{item.step}</span>
                  <span className="process-step-icon" aria-hidden="true">
                    <StepIcon />
                  </span>
                </div>
                <h3>{t(item.titleKey)}</h3>
                <p>{t(item.descKey)}</p>
              </li>
            )
          })}
        </ol>
      </Section>

      {/* C. PROJETOS EM DESTAQUE */}
      <Section
        id="projetos-destaque"
        kicker={t('featuredProjectsEyebrow')}
        title={t('featuredProjectsTitle')}
        subtitle={t('featuredProjectsSubtitle')}
        action={
          <button type="button" className="text-button" onClick={() => onNavigate('projects')}>
            {t('viewAllProjects')} <FaArrowRight aria-hidden="true" />
          </button>
        }
      >
        <div className="filter-row" role="tablist" aria-label={t('featuredProjectsTitle')}>
          {projectStages.map((stage) => {
            const count = filterApps(orderedProjects, stage.id).length
            return (
              <button
                type="button"
                role="tab"
                aria-selected={stageFilter === stage.id}
                className={stageFilter === stage.id ? 'filter active' : 'filter'}
                key={stage.id}
                onClick={() => setStageFilter(stage.id)}
              >
                <span>{t(stage.translationKey)}</span>
                <span className="filter-count">{count}</span>
              </button>
            )
          })}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="case-study-grid">
            {filteredProjects.map((project) => (
              <ProductCard key={project.id} item={project} onOpen={onOpen} />
            ))}
          </div>
        ) : (
          <div className="empty-stage-box">
            <strong>{t('noProjectsInStage')}</strong>
            <p>{t('noProjectsInStageHint')}</p>
          </div>
        )}

        <div className="showcase-stack">
          <ProjectShowcase
            eyebrow={t('accounting')}
            title={t('accountingTitle')}
            description={t('accountingDescription')}
            projects={accountingAutomationProjects}
            icon="Py"
            onOpen={onOpen}
            emptyTitle={t('accountingLgpdTitle')}
            emptyMessage={t('accountingLgpdMessage')}
          />
          <ProjectShowcase
            eyebrow={t('github')}
            title={t('githubTitle')}
            description={t('githubDescription')}
            projects={githubWebsiteProjects}
            icon="<>"
            onOpen={onOpen}
            enableIframePreview
            wide
          />
        </div>
      </Section>

      {/* D. COMPETÊNCIAS E TECNOLOGIAS */}
      <Section
        id="competencias"
        kicker={t('competenciesEyebrow')}
        title={t('competenciesTitle')}
        subtitle={t('competenciesSubtitle')}
      >
        <div className="competencies-grid">
          {competencyAreas.map((area) => {
            const Icon = competencyIcons[area.id]
            const linkedProjects = area.evidenceProjects.map((id) => projectsById[id]).filter(Boolean)

            return (
              <article className="competency-card" key={area.id}>
                <div className="competency-head">
                  <span className="competency-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{t(area.titleKey)}</h3>
                </div>
                <p className="competency-desc">{t(area.descKey)}</p>

                <div className="tech-chips">
                  {area.technologies.map((tech) => (
                    <span className="tech-chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="competency-evidence">
                  <span className="snippet-label">{t('evidenceLabel')}</span>
                  <p>{t(area.evidenceKey)}</p>
                  {linkedProjects.length > 0 && (
                    <div className="evidence-links">
                      {linkedProjects.map((project) => (
                        <button
                          type="button"
                          key={project.id}
                          className="evidence-link"
                          onClick={() => onOpen(project)}
                        >
                          {project.name} ↗
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </Section>

      {/* E. SOBRE O PROFISSIONAL */}
      <Section id="sobre-profissional" kicker={t('aboutSectionEyebrow')} title={t('aboutSectionTitle')}>
        <div className="home-about-card">
          <div className="home-about-photo-wrap">
            {profile.photo ? (
              <img className="home-about-photo" src={profile.photo} alt={profile.name} loading="lazy" />
            ) : (
              <div className="home-about-initials">FS</div>
            )}
          </div>

          <div className="home-about-copy">
            <p className="home-about-lead">{t('aboutSummaryLead')}</p>
            <p className="home-about-body">{t('aboutSummaryBody')}</p>

            <div className="education-row">
              {profile.education.map((edu) => (
                <div className="education-pill" key={edu.id}>
                  <FaGraduationCap aria-hidden="true" />
                  <div>
                    <strong>{t(edu.labelKey)}</strong>
                    <span>{t(edu.statusKey)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pillar-chips">
              {profile.pillars.map((pillarKey) => (
                <span className="meta-pill" key={pillarKey}>
                  {t(pillarKey)}
                </span>
              ))}
            </div>

            <div className="home-about-actions">
              <button type="button" className="button primary" onClick={() => onNavigate('about')}>
                <span>{t('readFullTrajectory')}</span>
                <FaArrowRight aria-hidden="true" />
              </button>
              {resumeHref && (
                <a
                  className="button secondary"
                  href={resumeHref}
                  download={hasResumeFile ? profile.resume.fileName : undefined}
                >
                  <FaFileDownload aria-hidden="true" />
                  <span>{resumeButtonLabel}</span>
                </a>
              )}
              {whatsappLink && (
                <a className="button ghost" href={whatsappLink} target="_blank" rel="noreferrer">
                  <FaWhatsapp aria-hidden="true" />
                  <span>{t('talkWhatsapp')}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* PUBLICAÇÕES AUTORAIS (acesso preservado ao acervo de e-books) */}
      {ebooks.length > 0 && (
        <section className="publications-strip">
          <div className="publications-copy">
            <span className="eyebrow">{t('publicationsEyebrow')}</span>
            <h2>{t('publicationsTitle')}</h2>
            <p>{t('publicationsSubtitle')}</p>
            <div className="publications-actions">
              <button type="button" className="button secondary" onClick={() => onNavigate('ebooks')}>
                <FaBookOpen aria-hidden="true" />
                <span>
                  {t('explorePublications')} ({ebooks.length})
                </span>
              </button>
              {bannerBook && (
                <button type="button" className="text-button" onClick={() => onOpen(bannerBook)}>
                  {getEbookTitle(bannerBook, language)} ↗
                </button>
              )}
            </div>
          </div>
          {bannerBook?.cover && (
            <button
              type="button"
              className="publications-preview"
              onClick={() => onOpen(bannerBook)}
              aria-label={getEbookTitle(bannerBook, language)}
            >
              <img src={bannerBook.cover} alt={getEbookTitle(bannerBook, language)} loading="lazy" />
            </button>
          )}
        </section>
      )}

      {/* F. CONTATO E REDES PROFISSIONAIS */}
      <section id="contato" className="contact-section">
        <div className="contact-intro">
          <span className="eyebrow">{t('contactEyebrow')}</span>
          <h2>{t('contactTitle')}</h2>
          <p>{t('contactSubtitle')}</p>
        </div>

        <div className="contact-grid">
          {contactChannels.map((channel) => {
            const Icon = contactIcons[channel.label]
            const isMail = channel.href.startsWith('mailto:')
            const actionText =
              channel.label === 'E-mail'
                ? t('sendEmail')
                : channel.label === 'WhatsApp'
                  ? t('sendMessage')
                  : t('openProfile')

            return (
              <a
                key={channel.label}
                href={channel.href}
                target={isMail ? undefined : '_blank'}
                rel={isMail ? undefined : 'noreferrer'}
                className={`contact-card contact-${channel.label.toLowerCase().replace(/[^a-z]/g, '')}`}
              >
                <span className="contact-icon" aria-hidden="true">
                  <Icon />
                </span>
                <div className="contact-meta">
                  <strong>{channel.label}</strong>
                  <span>{actionText} ↗</span>
                </div>
              </a>
            )
          })}
        </div>

        {resumeHref && (
          <div className="contact-resume-bar">
            <div className="contact-resume-copy">
              <span className="contact-icon contact-resume-icon" aria-hidden="true">
                <FaFileDownload />
              </span>
              <div>
                <strong>{t('resumeLabel')}</strong>
                <span>{hasResumeFile ? t('resumeActionReady') : t('resumeActionRequest')}</span>
              </div>
            </div>
            <a
              className="button primary"
              href={resumeHref}
              download={hasResumeFile ? profile.resume.fileName : undefined}
            >
              <FaFileDownload aria-hidden="true" />
              <span>{resumeButtonLabel}</span>
            </a>
          </div>
        )}
      </section>
    </main>
  )
}
