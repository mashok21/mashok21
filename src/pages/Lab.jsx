import ExternalLink from '../components/ExternalLink'
import { useState } from 'react'
import { models } from '../data/models'
import { Sheet, Rows } from './Directory'
const fmt = (x) => Number(x.toFixed(2)).toLocaleString('en-US')
function Model({ m }) {
  const [v, set] = useState(m.start)
  const a = Array.from({ length: m.n + 1 }, (_, t) => [
    t,
    m.reference ? m.reference(t) : m.curve(t, m.base),
    m.curve(t, v),
  ])
  const ceiling = Math.ceil(Math.max(...a.flatMap((r) => r.slice(1))) / 10) * 10
  const X = (t) => 60 + (500 * t) / m.n,
    Y = (y) => 214 - (184 * y) / ceiling
  const end = a.at(-1)
  return (
    <section id={m.key} className="model">
      <h2>{m.title}</h2>
      <p>{m.prompt}</p>
      <label htmlFor={m.key + '-value'}>
        {m.label}{' '}
        <strong>
          {v}
          {m.unit}
        </strong>
      </label>
      <input
        type="range"
        id={m.key + '-value'}
        min={m.min}
        max={m.max}
        value={v}
        aria-valuetext={v + m.unit}
        onChange={(e) => set(Number(e.target.value))}
      />
      <div className="key">
        ━━ Scenario &nbsp; · &nbsp; ┄┄ {m.reference ? 'Rental' : 'Baseline ' + m.base + m.unit}
      </div>
      <svg
        viewBox="0 0 590 257"
        role="img"
        aria-label={m.y + ' by ' + m.axis + '. Values in the table below.'}
      >
        <text x="60" y="16">
          {m.y}
        </text>
        {[0, 0.5, 1].map((k) => (
          <g key={k}>
            <text x="52" y={Y(k * ceiling) + 5} textAnchor="end">
              {fmt(k * ceiling)}
            </text>
            <path d={'M60 ' + Y(k * ceiling) + 'h500'} stroke="currentColor" opacity=".18" />
            <text x={X(Math.floor(k * m.n))} y="240" textAnchor="middle">
              {Math.floor(k * m.n)}
            </text>
          </g>
        ))}
        {[1, 2].map((j) => (
          <polyline
            key={j}
            points={a.map((r) => X(r[0]) + ',' + Y(r[j])).join(' ')}
            fill="none"
            stroke={j === 1 ? 'currentColor' : 'var(--copper)'}
            strokeWidth="3"
            strokeDasharray={j === 1 ? '6 6' : undefined}
          />
        ))}
      </svg>
      <p aria-live="polite">
        <strong>
          {m.axis} {m.n}
        </strong>{' '}
        · Scenario {fmt(end[2])} · Baseline {fmt(end[1])}
      </p>
      <p>{m.question}</p>
      <details>
        <summary>Method and data</summary>
        <p>{m.formula}</p>
        <table>
          <caption>{m.y}</caption>
          <thead>
            <tr>
              <th>{m.axis}</th>
              <th>Baseline</th>
              <th>Scenario</th>
            </tr>
          </thead>
          <tbody>
            {a.map((r) => (
              <tr key={r[0]}>
                {r.map((v, i) => (
                  <td key={i}>{fmt(v)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p><ExternalLink href="https://github.com/mashok21/economics-lab/blob/main/models.mjs">View the equations on GitHub</ExternalLink></p>
      </details>
    </section>
  )
}
export default function Lab() {
  return (
    <Sheet
      title="Economics lab"
      tag="Interactive models"
      lead="Change one assumption at a time. These classroom exercises use hypothetical inputs and show the arithmetic behind each chart."
    >
      <div className="actions">
        {models.map((m) => (
          <a key={m.key} href={'#' + m.key}>
            {m.title}
          </a>
        ))}
      </div>
      <p>
        <ExternalLink href="https://github.com/mashok21/economics-lab">Run the models locally</ExternalLink>
        {' '}or try three Python experiments on growth, portfolio risk and paired observations.
      </p>
      <noscript>
        Enable JavaScript to adjust the scenarios. The starting values are shown below.
      </noscript>
      {models.map((m) => (
        <Model key={m.key} m={m} />
      ))}
      <Rows
        items={[
          [
            '/austrianprocess',
            'Austrian Process',
            'Interactive capital structure, interest-rate data and a research assistant.',
          ],
          ['/tech-stack', 'Code and technical tools', 'Explore the software behind my work.'],
          [
            '/lab-data.csv',
            'Download example data',
            'CSV with all five models at their starting settings.',
          ],
        ]}
      />
    </Sheet>
  )
}
