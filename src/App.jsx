import { useEffect, useState } from 'react'
import { apps } from './data/apps'
import { ebooks } from './data/ebooks'
import { profile } from './data/profile'
import { accountingAutomationProjects, githubWebsiteProjects } from './data/projects'
import Header from './components/Header'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import CaseStudy from './pages/CaseStudy'
import Detail from './pages/Detail'
import About from './pages/About'
import SearchResults from './pages/SearchResults'
import FeedbackModal from './components/FeedbackModal'
import { allItems as getAllItems, allProjects as getAllProjects } from './utils/catalog'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import { useLanguage } from './i18n/useLanguage'
import './App.css'

// App compõe o portfólio: estado global, tema, idioma e roteamento por hash
// compatível com hospedagem estática (GitHub Pages).
const portfolioProjects = getAllProjects(apps, accountingAutomationProjects, githubWebsiteProjects)
const catalogItems = getAllItems(portfolioProjects, ebooks)
const ebooksWithCovers = ebooks.filter((item) => item.cover)
const bannerBookStorageKey = 'nandostore-banner-book'

const readHash = () => window.location.hash.slice(2) || 'home'

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

function AppContent() {
  const { t } = useLanguage()
  const [theme, setTheme] = useState(() => localStorage.getItem('nandostore-theme') || 'light')
  const [query, setQuery] = useState('')
  const [route, setRoute] = useState(readHash)
  const [selected, setSelected] = useState(null)
  const [bannerBook] = useState(() => {
    if (!ebooksWithCovers.length) return null
    const previousBookId = localStorage.getItem(bannerBookStorageKey)
    const previousIndex = ebooksWithCovers.findIndex((item) => item.id === previousBookId)
    return ebooksWithCovers[(previousIndex + 1) % ebooksWithCovers.length]
  })
  const [visits] = useState(() => Number(localStorage.getItem('nandostore-visits') || 0) + 1)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [feedbackItem, setFeedbackItem] = useState(null)

  const githubLink = profile.socialLinks.find((link) => link.label === 'GitHub')?.href
  const linkedinLink = profile.professionalLinks.find((link) => link.label === 'LinkedIn')?.href

  useEffect(() => {
    localStorage.setItem('nandostore-visits', String(visits))
  }, [visits])

  useEffect(() => {
    if (bannerBook) localStorage.setItem(bannerBookStorageKey, bannerBook.id)
  }, [bannerBook])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('nandostore-theme', theme)
  }, [theme])

  // Suporta rotas canônicas (#/project/:id, #/projects, #/ebook/:id, #/about)
  // e preserva compatibilidade com links legados (#/app/:id, #/game/:id, #/apps).
  useEffect(() => {
    const handleHash = () => {
      const nextRoute = readHash()
      const [kind, id] = nextRoute.split('/')
      setRoute(nextRoute)
      if (kind === 'project' || kind === 'app' || kind === 'game') {
        setSelected(portfolioProjects.find((item) => item.id === id) || null)
      } else if (kind === 'ebook') {
        setSelected(ebooks.find((item) => item.id === id) || null)
      } else {
        setSelected(null)
      }
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const navigate = (next) => {
    setSelected(null)
    setQuery('')
    window.location.hash = `/${next}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openItem = (item) => {
    setQuery('')
    const prefix = item.type === 'ebook' ? 'ebook' : 'project'
    window.location.hash = `/${prefix}/${item.id}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openFeedback = (item = null) => {
    setFeedbackItem(item)
    setFeedbackOpen(true)
  }

  let content
  if (query.trim()) {
    content = (
      <main>
        <SearchResults items={catalogItems} query={query} onOpen={openItem} />
      </main>
    )
  } else if (selected) {
    content =
      selected.type === 'ebook' ? (
        <Detail key={selected.id} item={selected} onBack={() => navigate('ebooks')} onFeedback={() => openFeedback(selected)} />
      ) : (
        <CaseStudy
          key={selected.id}
          item={selected}
          projects={portfolioProjects}
          onBack={() => navigate('projects')}
          onOpen={openItem}
          onFeedback={() => openFeedback(selected)}
        />
      )
  } else if (route === 'projects' || route === 'apps') {
    content = <Catalog type="projects" apps={portfolioProjects} ebooks={ebooks} onOpen={openItem} />
  } else if (route === 'ebooks') {
    content = <Catalog type="ebooks" apps={portfolioProjects} ebooks={ebooks} onOpen={openItem} />
  } else if (route === 'about') {
    content = <About onNavigate={navigate} />
  } else {
    content = (
      <Home
        projects={portfolioProjects}
        ebooks={ebooks}
        bannerBook={bannerBook}
        onOpen={openItem}
        onNavigate={navigate}
      />
    )
  }

  return (
    <div className="app-shell">
      <Header
        query={query}
        setQuery={setQuery}
        theme={theme}
        setTheme={setTheme}
        route={route}
        onNavigate={navigate}
      />
      {content}
      <footer className="site-footer">
        <div className="footer-brand">
          <strong>© {new Date().getFullYear()} NandoStore</strong>
          <span>{t('footer')}</span>
        </div>
        <div className="footer-links">
          {githubLink && (
            <a href={githubLink} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}
          {linkedinLink && (
            <a href={linkedinLink} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          )}
          <button type="button" onClick={() => navigate('about')}>
            {t('aboutPortal')} ↗
          </button>
          <button type="button" onClick={() => openFeedback()}>
            {t('share')} ↗
          </button>
          <span className="visit-counter">
            {t('visits')}: {visits}
          </span>
        </div>
      </footer>
      <FeedbackModal item={feedbackItem} open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </div>
  )
}
