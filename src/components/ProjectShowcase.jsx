import { FaArrowRight } from 'react-icons/fa'
import { useLanguage } from '../i18n/useLanguage.js'
import { getProjectStage, getStageLabelKey } from '../utils/catalog'

// Recebe listas de demonstrações técnicas de src/data/projects.js.
// Mantém o estado vazio orientativo até existirem projetos reais cadastrados;
// quando preenchida, cada entrada também pode abrir seu estudo de caso via `onOpen`.
export default function ProjectShowcase({
  eyebrow,
  title,
  description,
  projects,
  icon,
  onOpen,
  emptyTitle,
  emptyMessage,
}) {
  const { t } = useLanguage()

  return (
    <section className="project-showcase">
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
        <div className="showcase-grid">
          {projects.map((project) => {
            const stage = getProjectStage(project)
            return (
              <article className="showcase-card" key={project.id}>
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
                  {project.repository && (
                    <a href={project.repository} target="_blank" rel="noreferrer">
                      {t('repository')} ↗
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      {t('demo')} ↗
                    </a>
                  )}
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
