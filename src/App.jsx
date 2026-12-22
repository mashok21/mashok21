import { useState } from 'react'
import { identity as me, links, paths } from './data/profile'
import Home from './pages/Home'
import Research from './pages/Research'
import Lab from './pages/Lab'
import { Writing, Practice, About, Contact } from './pages/Directory'
import Teaching from './pages/Teaching'
import Consulting from './pages/Consulting'
import Experience from './pages/Experience'
import Qualifications from './pages/Qualifications'
import TechStack from './pages/TechStack'
import ContinuousLearning from './pages/ContinuousLearning'
import IbbiValuation from './pages/IbbiValuation'
import AustrianProcess from './pages/AustrianProcess'
import MannheimCapital from './pages/MannheimCapital'
import NotFound from './pages/NotFound'
const pages = {
  '/': Home,
  '/about': About,
  '/research': Research,
  '/doctoral-research': Research,
  '/lab': Lab,
  '/writing': Writing,
  '/practice': Practice,
  '/contact': Contact,
  '/teaching': Teaching,
  '/consulting': Consulting,
  '/experience': Experience,
  '/qualifications': Qualifications,
  '/tech-stack': TechStack,
  '/continuous-learning': ContinuousLearning,
  '/ibbi-valuation': IbbiValuation,
  '/austrianprocess': AustrianProcess,
  '/mannheim-capital': MannheimCapital,
}
export default function App({ path }) {
  const [open, toggle] = useState(false)
  const Page =
    pages[path] ||
    (path.startsWith('/research/') ? Research : path.startsWith('/writing/') ? Writing : NotFound)
  return (
    <>
      <a href="#content" className="skip">
        Skip to content
      </a>
      <header
        className="mast"
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            toggle(false)
            document.getElementById('menu').focus()
          }
        }}
      >
        <div className="frame bar">
          <a href="/" className="wordmark">
            <span>AM</span> Ashok M
          </a>
          <button
            id="menu"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? 'Close ×' : 'Menu ☰'}
          </button>
          <nav id="navigation" data-open={open}>
            {[...links, ['Contact', '/contact']].map(([label, href]) => (
              <a
                key={href}
                href={href}
                aria-current={
                  path === href
                    ? 'page'
                    : path.startsWith(href + '/') || paths[href.slice(1)]?.includes(path)
                      ? 'location'
                      : undefined
                }
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="content">
        <Page path={path} />
      </main>
      <footer className="end">
        <div className="frame">
          <div>
            <strong>Ashok M</strong> · Bengaluru, India
          </div>
          <nav aria-label="Footer">
            <a href="/contact">Contact</a>
            <a href={me.linkedin}>LinkedIn</a>
            <a href={me.github}>GitHub</a>
            <a href="/feed.xml">RSS</a>
            <a href="/cv/Ashok-M-CV.pdf">CV (PDF)</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
