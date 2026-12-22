import SectionHeader from '../components/SectionHeader'
import Section from '../components/Section'

export default function Consulting() {
  return (
    <div className="page">
      <div className="container">
        <SectionHeader
          eyebrow="Engagement"
          title="Consulting"
          intro="I study how changes in credit and liquidity affect investment decisions in India."
        />

        <Section title="Stonelink Investment Labs">
          <p>
            Stonelink is a private research and intelligence firm based in R.A. Puram, Chennai,
            incorporated in September 2019. It tracks Indian capital markets through macro research and
            quantitative analysis.
          </p>
          <p>
            I've served as Research Economist since January 2026, working out of Bengaluru. The role
            involves producing periodic commentary on credit conditions, liquidity cycles, and
            interest-rate transmission, work that feeds directly into capital allocation decisions for
            investment teams.
          </p>
        </Section>

        <Section title="A research question">
          <p>
            When borrowing costs fall, which stages of production expand first? I study interest-rate
            transmission through the timing of commitments to equipment, construction and working
            capital. You can explore a simplified example in the <a href="/lab">economics lab</a>.
          </p>
        </Section>
      </div>
    </div>
  )
}
