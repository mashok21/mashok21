import { Share } from '../components/Connect'
import { phd, publications as papers, presentations } from '../data/research'
import { Sheet, Rows } from './Directory'
const org = 'https://orcid.org/' + phd.orcid
function Papers({ except }) {
  return (
    <Rows
      items={papers
        .filter((p) => p !== except)
        .map((p) => [p.path, p.title, p.journal + ' · ' + p.year])}
    />
  )
}
export default function Research({ path }) {
  let p = papers.find((p) => p.path === path)
  if (p)
    return (
      <Sheet title={p.title} tag={'Journal article · ' + p.year} lead={p.note}>
        <p>{p.citation}</p>
        <div className="actions">
          <a className="solid" href={p.url}>
            {p.doi
              ? 'Open DOI'
              : p.url === p.certificateUrl
                ? 'Publication certificate'
                : 'Journal article'}{' '}
            ↗
          </a>
          {p.paperUrl && <a href={p.paperUrl}>Full text (PDF)</a>}
          {p.certificateUrl !== p.url && p.certificateUrl && (
            <a href={p.certificateUrl}>Publication certificate</a>
          )}
        </div>
        <h2>Export citation</h2>
        <div className="actions">
          {['bib', 'ris'].map((ext) => (
            <a key={ext} href={'/citations/' + p.slug + '.' + ext} download>
              {ext === 'bib' ? 'BibTeX' : 'RIS'} ↓
            </a>
          ))}
        </div>
        <Share path={path} />
        <h2>Related papers</h2>
        <Papers except={p} />
        <a href="/research">← Research</a>
      </Sheet>
    )
  if (path === '/doctoral-research')
    return (
      <Sheet
        tag="Economics · PhD in progress"
        title="The timing of AI investment"
        lead="How do credit conditions influence the commitments NASDAQ-100 firms make to artificial intelligence?"
      >
        <h2>Why timing matters</h2>
        <p>
          A data centre needs land, power and computing equipment. A firm may commit to one input years
          before the others are available. If demand changes in the meantime, which commitments can it
          unwind?
        </p>
        <h2>Research approach</h2>
        <p>
          I use Austrian capital and business cycle theory to examine the sequence of investment
          decisions under uncertainty. The central challenge is to distinguish investment supported by
          durable demand from projects that depend on unusually favourable credit conditions.
        </p>
        <p>
          Consider the difference between an hourly rental of computing capacity and a long-term power
          agreement. Their value depends on the timing of revenue and the cost of changing course. The{' '}
          <a href="/lab#timing">factory model</a> illustrates this timing problem with hypothetical
          inputs.
        </p>
        <h2>Thesis record</h2>
        <p>
          <em>{phd.thesis}</em>
        </p>
        <p>
          {phd.degree} · {phd.institution} · {phd.status}
        </p>
        <p>Supervisor · {phd.supervisor}</p>
        <p>
          Research is ongoing. No thesis results or underlying firm-level datasets are published here.
        </p>
        <div className="actions">
          <a href={org}>ORCID ↗</a>
          <a href="/contact">Discuss the research →</a>
        </div>
        <Share path={path} />
        <h2>Related work</h2>
        <Papers />
      </Sheet>
    )
  return (
    <Sheet
      title="Research"
      tag="Economics · Srinivas University"
      lead="I study how changes in credit conditions affect the timing and structure of investment."
    >
      <a href="/doctoral-research" className="feature">
        <span className="kicker">Doctoral research · In progress</span>
        <h2>AI investment and capital structure in NASDAQ-100 firms →</h2>
        <p>Research question, theoretical approach and thesis record</p>
      </a>
      <div className="actions">
        <a href={org}>ORCID {phd.orcid} ↗</a>
        <a href="/cv/Ashok-M-Academic.pdf">Academic CV ↓</a>
      </div>
      <h2>Journal publications</h2>
      <Papers />
      <h2>Conference presentations</h2>
      <Rows
        items={presentations.map((x) => [
          x.certificateUrl,
          x.title,
          x.venue + ' · ' + x.date + ' · Certificate',
        ])}
      />
    </Sheet>
  )
}
