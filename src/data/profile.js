export const identity = {
  name: 'Ashok M',
  site: 'https://mashok21.com',
  email: 'ashok@mannheimcapital.com',
  linkedin: 'https://www.linkedin.com/in/ashokm-ca-cfa/',
  github: 'https://github.com/mashok21',
  arn: '267503',
  bio: 'Ashok M is a Bengaluru-based research economist and consultant to Stonelink Investment Labs. His doctoral research at Srinivas University examines AI investment and credit conditions at NASDAQ-100 firms. He teaches economics and statistics at JAIN Online and Srinivas University. A CFA charterholder and Fellow Chartered Accountant, he has worked across equity research, investment banking and corporate finance.',
}
export const links = [
  ['Home', '/'],
  ['Research', '/research'],
  ['Lab', '/lab'],
  ['Writing', '/writing'],
  ['Teaching', '/teaching'],
  ['Practice', '/practice'],
  ['About', '/about'],
]
export const paths = {
  research: ['/doctoral-research'],
  lab: ['/tech-stack', '/austrianprocess'],
  about: ['/experience', '/qualifications', '/continuous-learning'],
  practice: ['/mannheim-capital', '/consulting', '/ibbi-valuation'],
}
export const practice = [
  [
    '/consulting',
    'Economic consulting',
    'Stonelink Investment Labs · Credit conditions and monetary transmission in India.',
  ],
  [
    '/ibbi-valuation',
    'Registered valuation',
    'Valuation of securities and financial assets for corporate and statutory purposes.',
  ],
  [
    '/mannheim-capital',
    'Mutual fund distribution',
    'Mannheim Capital is my individual distribution practice. Ashok M · AMFI Registered Mutual Fund Distributor · ARN 267503.',
  ],
]
export const essays = [
  {
    date: '22 December 2026',
    slug: 'timing-of-capital',
    title: 'The two clocks of a factory',
    category: 'Capital theory',
    intro:
      'Why a cheaper loan and a shorter delivery time can change the same investment decision in different ways.',
    body: [
      'Suppose a factory has paid for a machine that will arrive in June. The building is ready, the operators have been hired and orders are waiting. In May the supplier moves delivery to September.',
      'Now imagine the bank offers a lower rate. What changes? The interest bill falls. The first shipment still leaves three months late. A spreadsheet with a single line for annual capital expenditure makes that distinction surprisingly hard to see.',
      'One clock measures the cost of tying up money. The other measures the sequence in which inputs become useful. A trained operator, a powered building and a machine can each be valuable, yet none produces this particular order alone.',
      'Try drawing two lines on a sheet of paper. Above the first, mark every date on which the business must make a payment it cannot recover. Above the second, mark every date on which something can ship. The distance between those lines is a useful starting point for a conversation about capital.',
      'The exercise also suggests a test. If the operator can move to another line and the factory can rent a substitute machine, the cost of the delay falls. What matters is the next best use of the resources already committed.',
    ],
    related: '/lab#timing',
    action: 'Run the factory example',
  },
  {
    date: '22 December 2026',
    slug: 'reading-a-rate',
    title: 'What does a rate change reach first?',
    category: 'Monetary economics',
    intro: 'A classroom exercise in tracing the path from a policy decision to a firm’s cash flow.',
    body: [
      'Give two students the same balance sheet. Each business owes ten million rupees and pays eight per cent a year. One loan resets tomorrow. The other carries a fixed rate for three more years.',
      'Suppose the floating rate falls by one percentage point at the reset. With a constant principal and a full year at the new rate, the first firm saves one hundred thousand rupees in annual interest. The second saves nothing on its existing loan.',
      'Ask each student to decide whether to order another machine. One may have a lower financing bill and an empty order book. The other may have a queue of customers and access to new financing at the lower rate.',
      'This distinction between existing debt and the next unit of borrowing matters when reading aggregate data. A modest change in average interest expense can coexist with a substantial change in the terms offered for new projects.',
      'For the next round, give one business a refinancing fee. Ask the class to calculate how long the lower rate must persist before refinancing pays for itself. The most useful question often comes from the student who wants to know when the firm can change its mind.',
    ],
    related: '/teaching',
    action: 'Explore teaching',
  },
]
