import { FaArrowRight, FaGithub, FaGooglePlay } from 'react-icons/fa'
import MediaPlaceholder from './MediaPlaceholder'
import { useLanguage } from '../i18n/useLanguage.js'
import { getProjectStage, getStageLabelKey } from '../utils/catalog'

// Card de projeto orientado a estudo de caso: evidencia identidade visual,
// situação atual, problema motivador, solução desenvolvida, tecnologias
// principais e acesso direto ao estudo de caso completo.
export default function ProductCard({ item, onOpen }) {
  const { t } = useLanguage()
  const isGame = item.type === 'game'
  const stage = getProjectStage(item)
  const stageLabel = t(getStageLabelKey(stage))
  const technologies = (item.technologies || []).slice(0, 4)
  const problemText = item.problemSummary || ''
  const solutionText = item.solutionSummary || item.description || ''
  const repoUrl = item.github || item.repository

  return (
    <article className="project-card">
      <div className="project-card-header">
        <div className="project-card-media" onClick={() => onOpen(item)} role="presentation">
          <MediaPlaceholder item={item} label={item.name} />
        </div>

        <div className="project-card-title-group">
          <div className="project-card-badges">
            <span className={`stage-badge stage-${stage}`}>{stageLabel}</span>
            {stage === 'in-development' && <span className="meta-pill">{t('comingSoonBadge')}</span>}
            {item.platform && <span className="meta-pill">{item.platform}</span>}
          </div>
          <h3>
            <button type="button" className="card-title-link" onClick={() => onOpen(item)}>
              {item.name}
            </button>
          </h3>
          {item.category && <span className="project-card-category">{item.category}</span>}
        </div>
      </div>

      <div className="project-card-body">
        <div className="case-snippet">
          <span className="snippet-label">{t(isGame ? 'labelInnovation' : 'labelProblem')}</span>
          <p className={problemText ? undefined : 'snippet-pending'}>
            {problemText || t(isGame ? 'innovationPending' : 'problemPending')}
          </p>
        </div>

        <div className="case-snippet">
          <span className="snippet-label">{t('labelSolution')}</span>
          <p className={solutionText ? undefined : 'snippet-pending'}>{solutionText || t('solutionPending')}</p>
        </div>

        {technologies.length > 0 && (
          <div className="tech-chips" aria-label={t('labelTechnologies')}>
            {technologies.map((tech) => (
              <span className="tech-chip" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="project-card-footer">
        <button type="button" className="button primary card-cta" onClick={() => onOpen(item)}>
          <span>{t('knowProject')}</span>
          <FaArrowRight aria-hidden="true" />
        </button>

        <div className="project-card-links">
          {item.googlePlay && (
            <a
              className="icon-link"
              href={item.googlePlay}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.name} — Google Play`}
              title="Google Play"
            >
              <FaGooglePlay aria-hidden="true" />
            </a>
          )}
          {repoUrl && (
            <a
              className="icon-link"
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.name} — GitHub`}
              title="GitHub"
            >
              <FaGithub aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
