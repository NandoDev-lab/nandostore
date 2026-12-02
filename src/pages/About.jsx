import ReactMarkdown from 'react-markdown'
import { FaArrowRight, FaEnvelope, FaFileDownload, FaGithub, FaGraduationCap, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage.js'

const profileIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  'E-mail': FaEnvelope,
  WhatsApp: FaWhatsapp,
}

// Página institucional do profissional. Aproveita integralmente os dados reais
// de src/data/profile.js, incluindo biografia multilíngue e links verificados.
export default function About({ onNavigate }) {
  const { t, language } = useLanguage()
  const biography = profile.biographyTranslations[language] || profile.biography

  const allLinks = [
    ...profile.professionalLinks.filter((l) => l.label === 'LinkedIn'),
    ...profile.socialLinks.filter((l) => l.label === 'GitHub'),
    ...profile.professionalLinks.filter((l) => l.label === 'E-mail'),
    ...profile.socialLinks.filter((l) => l.label === 'WhatsApp'),
  ]

  const whatsappLink = profile.socialLinks.find((l) => l.label === 'WhatsApp')?.href
  const emailLink = profile.professionalLinks.find((l) => l.label === 'E-mail')?.href
  const hasResumeFile = Boolean(profile.resume?.file)
  const resumeHref = hasResumeFile
    ? profile.resume.file
    : emailLink
      ? `${emailLink}?subject=${encodeURIComponent(t('resumeEmailSubject'))}`
      : ''
  const resumeButtonLabel = hasResumeFile ? t('downloadResume') : t('requestResume')

  return (
    <main className="about-page">
      <div className="about-profile">
        <div className="about-visual">
          <div className="about-portrait">
            {profile.photo ? <img className="about-photo" src={profile.photo} alt={profile.name} /> : 'FS'}
          </div>

          <div className="about-education-box">
            <span className="eyebrow">{t('educationLabel')}</span>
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

          <div className="profile-links">
            {allLinks.map((link) => {
              const Icon = profileIcons[link.label]
              const isMail = link.href.startsWith('mailto:')
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noreferrer'}
                  aria-label={link.label}
                  title={link.label}
                >
                  <Icon aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>

        <section className="about-copy">
          <span className="eyebrow">{t('aboutAuthor')}</span>
          <h1>
            Fernando <em>Saldanha</em>
          </h1>
          <h2>{t('aboutTitle')}</h2>

          <div className="pillar-chips">
            {profile.pillars.map((pillarKey) => (
              <span className="meta-pill" key={pillarKey}>
                {t(pillarKey)}
              </span>
            ))}
          </div>

          {biography ? (
            <div className="biography">
              <ReactMarkdown>{biography}</ReactMarkdown>
            </div>
          ) : (
            <p>{t('biographyPending')}</p>
          )}

          <div className="about-cta-row">
            {onNavigate && (
              <button type="button" className="button primary" onClick={() => onNavigate('projects')}>
                <span>{t('ctaProjects')}</span>
                <FaArrowRight aria-hidden="true" />
              </button>
            )}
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
            {emailLink && (
              <a className="button ghost" href={emailLink}>
                <FaEnvelope aria-hidden="true" />
                <span>{t('sendEmail')}</span>
              </a>
            )}
          </div>

          <div className="pending-list">
            {!biography && <span>{t('pendingBiography')}</span>}
            {!profile.photo && <span>{t('pendingPhoto')}</span>}
            {!profile.socialLinks.length && <span>{t('pendingSocial')}</span>}
            {!profile.professionalLinks.length && <span>{t('pendingContact')}</span>}
          </div>
        </section>
      </div>
    </main>
  )
}
