import { Profiles } from '../components/Connect'
import { Sheet, Rows } from './Directory'
import { mannheimArticles } from '../data/mannheimWriting'
import { identity } from '../data/profile'
export default function MannheimCapital() {
  return (
    <Sheet
      title="Mannheim Capital"
      tag="Individual mutual fund distribution"
      lead={'Ashok M · AMFI Registered Mutual Fund Distributor · ARN ' + identity.arn}
    >
      <a href="https://www.mannheimcapital.com/regulatory-disclosures">Regulatory disclosures ↗</a>
      <h2>About the practice</h2>
      <p>
        Mannheim Capital is the brand I use for my individual mutual fund distribution practice in
        Bengaluru. I assist clients with mutual fund transactions, KYC and folio servicing. The ARN
        belongs to me personally.
      </p>
      <p>
        Mutual Fund investments are subject to market risks, read all scheme related documents
        carefully.
      </p>
      <div className="actions">
        <a href="https://www.mannheimcapital.com/">Practice website ↗</a>
        <a href="https://www.mannheimcapital.com/contact">Distribution enquiries ↗</a>
      </div>
      <h2>Follow Mannheim Capital</h2>
      <div className="actions"><Profiles business /></div>
      <h2>From the practice</h2>
      <Rows items={mannheimArticles.map((x) => [x.url, x.title, x.date + ' · Mannheim Capital'])} />
    </Sheet>
  )
}
