import { essays } from '../data/profile'
export function Waves() {
  return (
    <svg aria-hidden="true" className="waves" viewBox="0 0 600 300" fill="none">
      {Array.from({ length: 29 }, (_, i) => (
        <path
          key={i}
          d={`M-15 ${156 + i * 3} C 115 ${148 + i * 6}, 138 ${15 + i * 8},300 ${128 + i * 4} S 495 ${i * 8}, 620 ${33 + i * 6}`}
          stroke={i === 11 ? '#bc6a36' : 'currentColor'}
          strokeWidth={i === 11 ? 2 : 1}
          opacity={i === 11 ? 1 : 0.38}
        />
      ))}
    </svg>
  )
}
export default function Home() {
  return (
    <>
      <div className="frame hero">
        <div>
          <span className="kicker">Research economist &nbsp; / &nbsp; Bengaluru, India</span>
          <h1>
            Ashok M<span>.</span>
          </h1>
          <p className="stand">
            I study how credit shapes investment and how technology changes the way we use capital.
          </p>
          <p className="sub">
            I consult for Stonelink Investment Labs and teach economics and statistics. My doctoral
            research at Srinivas University examines AI investment by NASDAQ-100 firms.
          </p>
          <div className="actions">
            <a className="solid" href="/research">
              Explore research <span>→</span>
            </a>
            <a href="/cv/Ashok-M-CV.pdf" download>
              Download CV ↓
            </a>
          </div>
        </div>
        <div className="portrait">
          <Waves />
          <img
            src="/images/ashok.webp"
            srcSet="/images/ashok-small.webp 480w, /images/ashok.webp 880w"
            sizes="(max-width:720px) 230px, (max-width:1280px) 29vw, 360px"
            width="880"
            height="1100"
            fetchpriority="high"
            alt="Ashok M"
          />
          <div className="signature">
            CFA &nbsp; · &nbsp; FCA &nbsp; · &nbsp; PhD scholar in Economics
          </div>
        </div>
      </div>
      <section className="selection">
        <div className="frame">
          <div className="rowhead">
            <h2>Selected work</h2>
            <a href="/about">Full profile →</a>
          </div>
          <div className="trio">
            {[
              [
                'Doctoral research',
                'The timing of AI investment',
                'How do credit conditions affect the commitments firms make to computing capacity?',
                '/doctoral-research',
              ],
              [
                'Interactive lab',
                'The cost of a delay',
                'Move a delivery date and see what happens to a factory’s first year of receipts.',
                '/lab#timing',
              ],
              ['Field notes', essays[1].title, essays[1].intro, '/writing/' + essays[1].slug],
            ].map(([type, title, desc, url], i) => (
              <a href={url} key={title}>
                <span className="kicker">
                  0{i + 1} &nbsp; / &nbsp; {type}
                </span>
                <h3>
                  {title} <span>↗</span>
                </h3>
                <p>{desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <div className="frame invitation">
        <h2>In the classroom</h2>
        <p>
          I teach behavioural economics and statistics at JAIN Online, and managerial economics,
          statistics and research methods at Srinivas University.
        </p>
        <div className="actions">
          <a href="/teaching">Teaching portfolio →</a>
          <a href="/contact">Speaking enquiries →</a>
        </div>
      </div>
    </>
  )
}
