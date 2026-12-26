import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { journey, projects, skills, type Project } from './data'
import { localized, useLanguage, type Locale } from './i18n'

function ThemeToggle() {
  const { t } = useLanguage()
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && matchMedia('(prefers-color-scheme: dark)').matches))
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; localStorage.setItem('theme', dark ? 'dark' : 'light') }, [dark])
  return <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={dark ? t('lightAria') : t('darkAria')}>{dark ? '○' : '◐'} <span>{dark ? t('dark') : t('light')}</span></button>
}

function LanguagePicker() {
  const { locale, setLocale, t } = useLanguage()
  const languages: Array<{ code: Locale; label: string; name: string }> = [{ code: 'uz', label: 'UZ', name: 'O‘zbekcha' }, { code: 'en', label: 'EN', name: 'English' }]
  return <div className="language-picker" role="group" aria-label={t('languageLabel')}>
    {languages.map(language => <button key={language.code} type="button" lang={language.code} aria-pressed={locale === language.code} aria-label={language.name} onClick={() => setLocale(language.code)}>{language.label}</button>)}
  </div>
}

function Header() {
  const { t } = useLanguage()
  return <header className="site-header wrap"><Link className="wordmark" to="/" aria-label="Shukrullakh">SH<span>.</span></Link><nav aria-label={t('navProjects')}><NavLink to="/projects">{t('navProjects')}</NavLink><a href="/#about">{t('navAbout')}</a><a href="/#contact">{t('navContact')}</a></nav><div className="header-tools"><LanguagePicker /><ThemeToggle /></div></header>
}

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span> }
function projectName(project: Project, locale: Locale) { return project.localizedName ? localized(project.localizedName, locale) : project.name }
function projectTags(project: Project, t: (key: string) => string) {
  const keys: Record<string, string> = { Product: 'tagProduct', Web: 'tagWeb', Engineering: 'tagEngineering', Telegram: 'tagTelegram', Automation: 'tagAutomation' }
  return project.tags.map(tag => keys[tag] ? t(keys[tag]) : tag).join(' · ')
}

function Hero() {
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()
  return <section className="hero wrap">
    <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
      <p className="eyebrow"><span className="status-dot" /> {t('heroEyebrow')}</p>
      <h1>{t('heroLine1')}<br /><em>{t('heroLine2')}</em></h1>
      <div className="hero-bottom"><p className="intro">{t('heroIntro')}</p><a className="text-link" href="#projects">{t('selectedWork')} <span>↓</span></a></div>
    </motion.div>
    <motion.div className="portrait-panel" initial={reduceMotion ? false : { opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .12 }} aria-label={t('portraitAria')}>
      <div className="portrait-frame"><div className="portrait-sun"/><div className="portrait-shape"><div className="portrait-head"/><div className="portrait-body"/></div><span className="portrait-label">{t('portrait')}<br />{t('imagePlaceholder')}</span><span className="portrait-index">{t('placeTashkent')} · 2026</span></div>
    </motion.div>
    <div className="hero-index"><span>{t('intro')}</span><span>{t('scroll')}</span></div>
  </section>
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { locale } = useLanguage()
  return <Link to={`/projects/${project.slug}`} className={`project-card ${featured ? 'featured' : ''}`}>
    <div className={`project-art art-${project.number}`}><span className="art-index">{project.number} / 03</span><span className="art-word">{projectName(project, locale).split(' ')[0]}</span><span className="art-caption">{localized(project.eyebrow, locale)}</span><span className="card-arrow"><Arrow /></span></div>
    <div className="project-info"><div><p className="eyebrow">{localized(project.eyebrow, locale)}</p><h3>{projectName(project, locale)}</h3><p className="project-summary">{localized(project.summary, locale)}</p></div><span className="project-status">{localized(project.status, locale)}</span></div>
  </Link>
}

function ProjectsSection() {
  const { t } = useLanguage()
  return <section className="section wrap" id="projects"><div className="section-heading"><div><p className="eyebrow">{t('selected')}</p><h2>{t('ideas1')}<br /><em>{t('ideas2')}</em></h2></div><Link className="text-link" to="/projects">{t('allProjects')} <Arrow /></Link></div><div className="projects-grid">{projects.slice(0, 2).map((p, i) => <ProjectCard key={p.slug} project={p} featured={i === 0} />)}</div></section>
}

function AboutSection() {
  const { t } = useLanguage()
  return <section className="about-section" id="about"><div className="wrap about-grid"><div><p className="eyebrow">{t('aboutEyebrow')}</p><h2>{t('about1')}<br /><em>{t('about2')}</em></h2></div><div className="about-copy"><p className="about-lead">{t('aboutLead')}</p><p>{t('aboutBody')}</p><a className="text-link" href="#contact">{t('meet')} <Arrow /></a></div></div></section>
}

function SkillsSection() {
  const { t, locale } = useLanguage()
  return <section className="section wrap skills-section"><div className="section-heading compact"><div><p className="eyebrow">{t('skillsEyebrow')}</p><h2>{t('skills1')}<br /><em>{t('skills2')}</em></h2></div><p className="side-note">{t('skillsNote')}</p></div><div className="skill-list">{skills.map(s => <div className="skill-row" key={s.mark}><span className="skill-number">{s.mark}</span><strong>{localized(s.name, locale)}</strong><span className="skill-state">{localized(s.state, locale)}</span><span className="skill-plus">↗</span></div>)}</div></section>
}

function JourneySection() {
  const { t, locale } = useLanguage()
  return <section className="journey-section"><div className="wrap journey-grid"><div><p className="eyebrow">{t('journeyEyebrow')}</p><h2>{t('journey1')}<br /><em>{t('journey2')}</em></h2><p className="side-note">{t('journeyNote')}</p></div><div className="timeline">{journey.map(item => <article className="timeline-item" key={localized(item.title, locale)}><span>{localized(item.date, locale)}</span><div><h3>{localized(item.title, locale)}</h3><p>{localized(item.detail, locale)}</p></div></article>)}<p className="placeholder-note">{t('achievementsPlaceholder')}</p></div></div></section>
}

function ContactSection() {
  const { t } = useLanguage()
  return <section className="contact-section wrap" id="contact"><p className="eyebrow">{t('contactEyebrow')}</p><h2>{t('contact1')}<br /><em>{t('contact2')}</em></h2><div className="contact-bottom"><p>{t('contactIntro')}</p><a className="contact-link" href="mailto:[EMAIL-PLACEHOLDER]">{t('contactAction')} <Arrow /></a></div><p className="placeholder-note">{t('contactPlaceholder')}</p></section>
}

function Footer() {
  const { t } = useLanguage()
  return <footer className="site-footer wrap"><Link className="wordmark" to="/">SH<span>.</span></Link><span>{t('footer')}</span><a href="#top">{t('backTop')}</a></footer>
}

function HomePage() { return <><Hero /><ProjectsSection /><AboutSection /><SkillsSection /><JourneySection /><ContactSection /></> }

function ProjectsPage() {
  const { t } = useLanguage()
  return <main className="wrap inner-page"><p className="eyebrow">{t('selected')}</p><h1>{t('pageTitle1')}<br /><em>{t('pageTitle2')}</em></h1><p className="page-intro">{t('pageIntro')}</p><div className="projects-grid all-projects">{projects.map(p => <ProjectCard key={p.slug} project={p} />)}</div></main>
}

function CaseStudy({ project }: { project: Project }) {
  const { t, locale } = useLanguage()
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length]
  const sections: Array<[string, string]> = [
    [t('context'), localized(project.context, locale)],
    [t('challenge'), localized(project.problem, locale)],
    [t('approach'), localized(project.approach, locale)],
    [t('outcome'), localized(project.outcome, locale)],
  ]
  return <main className="wrap case-page">
    <Link className="back-link" to="/projects">{t('backProjects')}</Link>
    <p className="eyebrow">{localized(project.eyebrow, locale)} · {t('caseStudy')}</p>
    <div className="case-title-row"><h1>{projectName(project, locale)}<span>.</span></h1><span className="project-status">{localized(project.status, locale)}</span></div>
    <p className="case-lead">{localized(project.summary, locale)}</p>
    <div className={`case-art project-art art-${project.number}`}><span className="art-word">{projectName(project, locale)}</span><span className="portrait-label">{t('imagePlaceholder')}</span></div>
    <div className="case-meta"><div><span>{t('role')}</span><strong>{localized(project.role, locale)}</strong></div><div><span>{t('tools')}</span><strong>{projectTags(project, t)}</strong></div><div><span>{t('period')}</span><strong>{t('periodUnknown')}</strong></div></div>
    <div className="case-content">{sections.map(([title, body]) => <section key={title}><p className="eyebrow">{title.toUpperCase()}</p><p>{body}</p></section>)}</div>
    <div className="case-next"><span>{t('nextProject')}</span><Link to={`/projects/${nextProject.slug}`}>{projectName(nextProject, locale)} <Arrow /></Link></div>
  </main>
}

function CaseRoute() {
  const { pathname } = useLocation()
  const slug = pathname.split('/').filter(Boolean).at(-1)
  const project = projects.find(p => p.slug === slug)
  return project ? <CaseStudy project={project} /> : <NotFound />
}

function NotFound() {
  const { t } = useLanguage()
  return <main className="wrap inner-page not-found"><p className="eyebrow">{t('notFound')}</p><h1>{t('lost1')}<br /><em>{t('lost2')}</em></h1><Link className="text-link" to="/">{t('home')} <Arrow /></Link></main>
}

export default function App() {
  const location = useLocation()
  const { t, locale } = useLanguage()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  useEffect(() => {
    document.title = `Shukrullakh — ${t('heroEyebrow')}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('metaDescription'))
  }, [locale, t])
  return <><a className="skip-link" href="#main-content">{t('skip')}</a><div id="top"><Header /><AnimatePresence mode="wait"><motion.div id="main-content" key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .18 }}><Routes location={location}><Route path="/" element={<HomePage />} /><Route path="/projects" element={<ProjectsPage />} /><Route path="/projects/:slug" element={<CaseRoute />} /><Route path="*" element={<NotFound />} /></Routes></motion.div></AnimatePresence><Footer /></div></>
}
