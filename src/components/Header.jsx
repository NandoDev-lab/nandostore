import { supportedLanguages } from '../i18n/languages.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Recebe busca, tema, rota ativa e callback de navegação controlados pelo App.
// O seletor de idioma grava a preferência via provider.
export default function Header({ query, setQuery, theme, setTheme, route, onNavigate }) {
  const { language, setLanguage, t } = useLanguage()

  const activeSection = route.startsWith('project') || route.startsWith('app') || route.startsWith('game') || route === 'projects' || route === 'apps'
    ? 'projects'
    : route.startsWith('ebook') || route === 'ebooks'
      ? 'ebooks'
      : route === 'about'
        ? 'about'
        : 'home'

  const handleNavClick = (event, target) => {
    event.preventDefault()
    onNavigate(target)
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand" href="#/home" onClick={(event) => handleNavClick(event, 'home')}>
          <span className="brand-mark">N</span>
          <span className="brand-text">
            Nando<span className="brand-accent">Store</span>
          </span>
        </a>

        <nav className="main-nav" aria-label={t('home')}>
          <button
            type="button"
            className={activeSection === 'home' ? 'active' : undefined}
            aria-current={activeSection === 'home' ? 'page' : undefined}
            onClick={() => onNavigate('home')}
          >
            {t('home')}
          </button>
          <button
            type="button"
            className={activeSection === 'projects' ? 'active' : undefined}
            aria-current={activeSection === 'projects' ? 'page' : undefined}
            onClick={() => onNavigate('projects')}
          >
            {t('projectsNav')}
          </button>
          <button
            type="button"
            className={activeSection === 'ebooks' ? 'active' : undefined}
            aria-current={activeSection === 'ebooks' ? 'page' : undefined}
            onClick={() => onNavigate('ebooks')}
          >
            {t('ebooks')}
          </button>
          <button
            type="button"
            className={activeSection === 'about' ? 'active' : undefined}
            aria-current={activeSection === 'about' ? 'page' : undefined}
            onClick={() => onNavigate('about')}
          >
            {t('about')}
          </button>
        </nav>

        <div className="header-actions">
          <label className="search">
            <span aria-hidden="true">⌕</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('search')}
              aria-label={t('search')}
            />
          </label>
          <select
            className="language-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={t('language')}
          >
            {supportedLanguages.map(([code, label]) => (
              <option value={code} key={code}>
                {label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={t('theme')}
            title={t('theme')}
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>
        </div>
      </div>
    </header>
  )
}
