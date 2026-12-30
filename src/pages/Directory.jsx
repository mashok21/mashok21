import { Profiles, Share } from '../components/Connect'
import { identity as me, practice, essays } from '../data/profile'
import { interests } from '../data/home'
export function Sheet({ title, tag, children, lead }) {
  return (
    <div className="page">
      <div className="container sheet">
        <span className="kicker">{tag}</span>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </div>
  )
}
export function Rows({ items }) {
  return (
    <div className="rows">
      {items.map(([href, title, note]) => (
        <a key={href} href={href}>
          <span>
            {title} <b>↗</b>
          </span>
          <small>{note}</small>
        </a>
      ))}
    </div>
  )
}
export function About() {
  return (
    <Sheet title="About Ashok" tag="Bengaluru · India" lead={me.bio}>
      <div className="actions">
        <a className="solid" href="/cv/Ashok-M-CV.pdf">
          Professional CV ↓
        </a>
        <a href="/cv/Ashok-M-Academic.pdf">Academic CV ↓</a>
        <a href="/cv/Ashok-M-Bio.txt" download>
          Speaker bio ↓
        </a>
      </div>
      <Rows
        items={[
          [
            '/experience',
            'Career',
            'From Deloitte and Irevna (part of Crisil, a company of S&P Global) to corporate finance and independent research.',
          ],
          [
            '/qualifications',
            'Education and credentials',
            'Degrees, professional registrations and the ICAI national rank.',
          ],
          [
            '/continuous-learning',
            'Continuing education',
            'Further training in economics, technology and applied research.',
          ],
          ['/tech-stack', 'Technical work', 'Software, models and the tools I use to build them.'],
        ]}
      />
      <h2>Research interests</h2>
      <ul>
        {interests.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <a href="/contact">Get in touch →</a>
    </Sheet>
  )
}
export function Practice() {
  return (
    <Sheet
      title="Professional practice"
      tag="Applied economics"
      lead="My work spans three distinct engagements. Each has its own scope and professional responsibilities."
    >
      <Rows items={practice} />
      <a href="/experience">Full career history →</a>
    </Sheet>
  )
}
export function Contact() {
  return (
    <Sheet
      title="Get in touch"
      tag="Contact · Bengaluru, India"
      lead="For research collaborations, teaching invitations or consulting enquiries, include the question you’re exploring and any dates you have in mind."
    >
      <div className="actions">
        <a href={'mailto:' + me.email}>{me.email}</a>
      </div>
      <h2>Connect</h2>
      <div className="actions">
        <Profiles />
      </div>
      <Rows
        items={[
          ['/cv/Ashok-M-Bio.txt', 'Speaker biography', 'For event programmes and introductions'],
          [
            'https://www.mannheimcapital.com/contact',
            'Mannheim Capital',
            'For mutual fund distribution enquiries',
          ],
        ]}
      />
    </Sheet>
  )
}
export function Writing({ path }) {
  let entry = essays.find((e) => path === '/writing/' + e.slug)
  if (entry)
    return (
      <Sheet title={entry.title} tag={entry.category} lead={entry.intro}>
        <article className="essay">
          <p className="by">
            Ashok M · {entry.date} · {Math.ceil(entry.body.join(' ').split(/\s+/).length / 200)} min
            read
          </p>
          {entry.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="actions">
            <a href={entry.related}>{entry.action} →</a>
            <a href="/writing">All writing</a>
          </div>
          <Share path={path} />
        </article>
      </Sheet>
    )
  return (
    <Sheet
      title="Writing"
      tag="Field notes"
      lead="Short essays and classroom examples on the timing of economic decisions."
    >
      <Rows items={essays.map((e) => ['/writing/' + e.slug, e.title, e.date + ' · ' + e.intro])} />
      <div className="actions">
        <a href="/feed.xml">Subscribe via RSS ↗</a>
        <a href="/research">Journal publications →</a>
      </div>
    </Sheet>
  )
}
