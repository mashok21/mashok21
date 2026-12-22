// Sourced from master_profile.md, Section 6.

export const phd = {
  degree: 'Doctor of Philosophy (PhD), Economics',
  institution: 'Srinivas University',
  status: 'In progress',
  thesis:
    'AI Investment Dynamics and Capital Structure Distortions Among NASDAQ-100 Firms: An Austrian Capital-Theoretic Evaluation',
  supervisor:
    'Dr V.B Hans, Research Professor, Institute of Management and Commerce, Srinivas University',
  orcid: '0009-0003-1163-1932',
  description:
    'Doctoral research in Austrian economics, capital theory and business cycles. It applies Austrian Business Cycle Theory (ABCT) to the current technology and AI investment cycle, reading capital-structure distortions, credit-fuelled malinvestment and entrepreneurial decision-making under uncertainty in how the sector allocates capital.',
}

const sources = [
  {
    citation:
      'Ashok, M., & Hans, V. B. (2025). A Review of the Austrian Economic Paradigm. World Journal of Economics, Business and Management, 2(1), 27–30. ISSN 3049-2181.',
    note: 'A review of the core principles of the Austrian school of economics, including subjectivism, entrepreneurship, market processes and methodological foundations.',
    url: 'https://wasrpublication.com/index.php/wjebm/article/view/132',
    paperUrl: 'https://wasrpublication.com/index.php/wjebm/article/download/132/125',
  },
  {
    citation:
      'Ashok, M., & Hans, V. B. (2025). Austrian Economic Thought: A Brief Overview and Introduction to Various Aspects. Kronika Journal, 25(8). ISSN 0023-4923.',
    note: 'An introductory overview of key ideas in Austrian economics, including subjectivism, market processes, entrepreneurship and disequilibrium.',
    url: 'https://doi.org/10.5281/zenodo.16888842',
    certificateUrl: 'https://drive.google.com/file/d/1JchfvHRlhfxmjh7r9eYmE_5BLEGzvHtT/view',
  },
  {
    citation:
      'Ashok, M., & Hans, V. B. (2025). Intertemporal coordination mechanism: Austrian insights on market coordination through time. International Journal of Management, Technology, and Social Sciences (IJMTS), 10(1), 154–171.',
    note: 'Applies Austrian coordination theory to how markets align plans across time.',
    url: 'https://doi.org/10.5281/zenodo.15233720',
    certificateUrl: 'https://drive.google.com/file/d/1TCCAK9FWiC3-LZojTNhVud6Dz7ll5P-U/view',
  },
  {
    citation:
      'Ashok, M., & Hans, V. B. (2025). Sustainable growth ideas by the Austrian School of Economics: A market-based approach to environmental sustainability. Juni Khyat, 15(1), Art. 03. ISSN 2278-4632.',
    note: 'A market-based, Austrian reading of sustainable growth and environmental outcomes.',
    url: 'https://drive.google.com/file/d/1SLq_LsR_g71bNWgCMHiD6UKphSWcn9GX/view',
    certificateUrl: 'https://drive.google.com/file/d/1SLq_LsR_g71bNWgCMHiD6UKphSWcn9GX/view',
  },
]

export const presentations = [
  {
    title: 'Austrian Insights: Markets, Innovation, and Disequilibrium',
    venue: 'International Conference on Innovation in Technology and Management (ICITM-2025)',
    date: 'Mar 2025',
    certificateUrl: 'https://drive.google.com/file/d/1LzCjzs9braCQeSgOFrK9RWG26GNYhE3E/view',
    description:
      'Examines Austrian perspectives on market processes, innovation and disequilibrium dynamics.',
  },
  {
    title:
      'Austrian Microeconomic Foundations: Market Processes, Entrepreneurship, and the Dynamics of Disequilibrium',
    venue:
      '2nd International Conference on Applied Research in Engineering Sciences (ICARES-2025), Ramaiah Institute of Technology',
    date: 'Feb 2025',
    certificateUrl: 'https://drive.google.com/file/d/1CqfgfwQiWvBW1ql3BwKPxZx3PL5nyrfo/view',
    description:
      'Examines Austrian microeconomic foundations of market processes, entrepreneurship and disequilibrium dynamics.',
  },
  {
    title: 'Sustainable Growth Ideas from the Austrian Economics School',
    venue:
      'ICSSR-sponsored international conference on Sustainable Development Goals, St Aloysius Deemed to be University',
    date: 'Jan 2025',
    certificateUrl: 'https://drive.google.com/file/d/1E3QOI0pAy0l7h6vp_6mnZjtxGeUvqi9e/view',
    description:
      'Examines sustainable growth through Austrian economics, with emphasis on entrepreneurship, market processes and institutional coordination.',
  },
]

const works = [
  [
    'austrian-paradigm',
    'A Review of the Austrian Economic Paradigm',
    'World Journal of Economics, Business and Management',
    '2',
    '1',
    '27–30',
  ],
  [
    'economic-thought',
    'Austrian Economic Thought: A Brief Overview and Introduction to Various Aspects',
    'Kronika Journal',
    '25',
    '8',
    '',
    '10.5281/zenodo.16888842',
  ],
  [
    'coordination',
    'Intertemporal coordination mechanism: Austrian insights on market coordination through time',
    'International Journal of Management, Technology, and Social Sciences',
    '10',
    '1',
    '154–171',
    '10.47992/ijmts.2581.6012.0379',
  ],
  [
    'sustainable-growth',
    'Sustainable growth ideas by the Austrian School of Economics: A market-based approach to environmental sustainability',
    'Juni Khyat',
    '15',
    '1',
  ],
]
export const publications = works.map(([slug, title, journal, volume, issue, pages, doi], i) => ({
  ...sources[i],
  slug,
  title,
  journal,
  volume,
  issue,
  pages,
  doi,
  year: 2025,
  path: '/research/' + slug,
  paperUrl: i === 1 ? 'https://kronika.ac/wp-content/uploads/29-KKJ2882.pdf' : sources[i].paperUrl,
  url: doi ? 'https://doi.org/' + doi : sources[i].url,
}))
