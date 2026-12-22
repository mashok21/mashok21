import { pedagogyNote } from './data/teaching.js'

export const routeMeta = {
  '/': {
    title: 'Research economist',
    description:
      'Ashok M studies credit, investment and technology. Explore his doctoral research, economic models, teaching and work in capital markets.',
  },
  '/experience': {
    title: 'Experience',
    description:
      'Twenty years in financial markets, including equity research, wealth management, investment banking and corporate-finance leadership.',
  },
  '/qualifications': {
    title: 'Qualifications',
    description:
      'CFA Charterholder, Fellow Chartered Accountant and IBBI Registered Valuer, plus education from a PhD in progress through school.',
  },
  '/research': {
    title: 'Research',
    description: 'Doctoral work in Economics, journal publications and conference presentations.',
  },
  '/austrianprocess': {
    title: 'Austrian Process',
    description:
      'An educational platform that turns Austrian capital theory into interactive tools: a visual model of capital structure, live interest-rate data, and a research assistant grounded in primary texts.',
  },
  '/teaching': {
    title: 'Teaching',
    description: pedagogyNote,
  },
  '/mannheim-capital': {
    title: 'Mannheim Capital',
    description:
      'Mannheim Capital is the brand of Ashok M, AMFI Registered Mutual Fund Distributor, ARN 267503.',
  },
  '/consulting': {
    title: 'Consulting',
    description:
      'Independent macro research advisory for Stonelink Investment Labs, putting Austrian capital theory to work as an industry consulting engagement.',
  },
  '/ibbi-valuation': {
    title: 'IBBI Valuation',
    description:
      'IBBI-registered valuations of listed and unlisted securities and financial assets through capadvisors.in, covering company law, insolvency, SEBI and FEMA matters.',
  },
  '/tech-stack': {
    title: 'Tech Stack',
    description:
      'The full-stack toolkit behind these projects: React and Vite on the frontend, a MERN backend, and Python for applied data science and AI/agent orchestration.',
  },
  '/continuous-learning': {
    title: 'Continuous Learning',
    description:
      'Certifications and coursework that feed directly into research, teaching or the tools used to build things.',
  },
}

import { publications } from './data/research.js'
import { essays } from './data/profile.js'
for (const [path, title, description] of [
  ['/about', 'About', 'Biography, professional experience, qualifications and downloadable CVs.'],
  [
    '/contact',
    'Contact',
    'Contact Ashok M for research collaborations, consulting and teaching enquiries.',
  ],
  [
    '/practice',
    'Practice',
    'Economic consulting, valuation and mutual fund distribution in Bengaluru.',
  ],
  [
    '/lab',
    'Economics lab',
    'Experiment with investment timing, compound growth, credit costs and interest rates in interactive economic models.',
  ],
  [
    '/writing',
    'Writing',
    'Short essays and teaching notes about capital, technology and economic decisions.',
  ],
  [
    '/doctoral-research',
    'AI investment and capital structure',
    'Doctoral research on credit conditions and AI investment in NASDAQ-100 firms at Srinivas University.',
  ],
  ...publications.map((p) => [p.path, p.title, p.note]),
  ...essays.map((p) => ['/writing/' + p.slug, p.title, p.intro]),
])
  routeMeta[path] = { title, description }
