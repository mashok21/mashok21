import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import sharp from 'sharp'
import { openSync } from 'fontkit'
const font = openSync(
  'node_modules/@fontsource/source-serif-4/files/source-serif-4-latin-400-normal.woff',
)
function lettering(str, x, y, size, fill, maxWidth) {
  const layout = font.layout(str)
  const scale = Math.min(size / font.unitsPerEm, maxWidth / layout.advanceWidth)
  let cursor = 0
  const shapes = layout.glyphs.map((g, i) => {
    const pos = layout.positions[i]
    const path =
      '<path transform="translate(' +
      (cursor + pos.xOffset) +
      ' ' +
      pos.yOffset +
      ')" d="' +
      g.path.toSVG() +
      '"/>'
    cursor += pos.xAdvance
    return path
  })
  return (
    '<g fill="' +
    fill +
    '" transform="translate(' +
    x +
    ' ' +
    y +
    ') scale(' +
    scale +
    ' ' +
    -scale +
    ')">' +
    shapes.join('') +
    '</g>'
  )
}
import { render } from '../.ssr/render.js'
import { routeMeta } from '../src/routeMeta.js'
import { identity as me, essays } from '../src/data/profile.js'
import { models } from '../src/data/models.js'
import { publications, phd } from '../src/data/research.js'
import { cv } from './cv.mjs'
const base = me.site
function output(path, s) {
  let dest = 'dist/' + path
  mkdirSync(dirname(dest), { recursive: true })
  writeFileSync(dest, s)
}
const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const template = readFileSync('dist/index.html', 'utf8')
if (!template.includes('<title>Ashok M</title>') || !template.includes('<div id="root"></div>'))
  throw Error('Missing HTML markers')
const person = {
  '@type': 'Person',
  '@id': base + '/#ashok',
  name: me.name,
  url: base + '/',
  image: base + '/images/ashok.webp',
  jobTitle: 'Research Economist',
  sameAs: [me.linkedin, me.github, 'https://orcid.org/' + phd.orcid],
}
const routes = Object.keys(routeMeta)
async function cover(path, title) {
  const slug = path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')
  const lines = ['']
  for (const word of title.split(' ')) {
    if (lines.at(-1).length + word.length > 30) lines.push('')
    lines[lines.length - 1] += word + ' '
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#102a43"/><path stroke="#d99b63" stroke-width="5" d="M72 140H222"/>${lettering('Ashok M   /   Bengaluru', 70, 100, 38, '#edc498', 820)}${lines.map((l, i) => lettering(l, 68, 242 + 68 * i, 54, 'white', 795)).join('')}${lettering('mashok21.com' + path, 70, 575, 27, '#ede8df', 1080)}</svg>`
  const pic = await sharp('public/images/ashok.webp').resize(270, 350).png().toBuffer()
  output(
    'share/' + slug + '.jpg',
    await sharp(Buffer.from(svg))
      .composite([{ input: pic, left: 894, top: 140 }])
      .jpeg({ quality: 87 })
      .toBuffer(),
  )
  return base + '/share/' + slug + '.jpg'
}
for (const path of [...routes, '/404']) {
  const { title, description } = routeMeta[path] || {
    title: 'Page not found',
    description: 'This page could not be found.',
  }
  const pageURL = base + path
  const heading = path === '/' ? 'Ashok M | Research Economist' : title + ' | Ashok M'
  const image = await cover(path, title)
  const paper = publications.find((p) => p.path === path)
  const essay = essays.find((e) => '/writing/' + e.slug === path)
  const schema = {
    '@context': 'https://schema.org',
    '@type': paper ? 'ScholarlyArticle' : essay ? 'Article' : path === '/' ? 'ProfilePage' : 'WebPage',
    name: title,
    description,
    url: pageURL,
    image,
    ...(paper || essay
      ? {
          headline: title,
          author: paper ? [person, { '@type': 'Person', name: 'V. Basil Hans' }] : person,
          datePublished: paper
            ? '2025'
            : new Date(essay.date + ' 00:00 UTC').toISOString().slice(0, 10),
          ...(paper
            ? { sameAs: paper.url, isPartOf: { '@type': 'Periodical', name: paper.journal } }
            : {}),
        }
      : { mainEntity: person }),
  }
  const html = render(path)
  if (!html.includes('<h1') || html.includes('undefined')) throw Error('Invalid HTML: ' + path)
  const meta = `<title>${escape(heading)}</title><link rel="canonical" href="${pageURL}"><meta name="description" content="${escape(description)}"><meta property="og:site_name" content="Ashok M"><meta property="og:type" content="${paper || essay ? 'article' : 'website'}"><meta property="og:url" content="${pageURL}"><meta name="twitter:card" content="summary_large_image">${[
    'og',
    'twitter',
  ]
    .map((prefix) =>
      Object.entries({ title: heading, description, image })
        .map(
          ([k, v]) =>
            '<meta ' +
            (prefix === 'og' ? 'property' : 'name') +
            '="' +
            prefix +
            ':' +
            k +
            '" content="' +
            escape(v) +
            '">',
        )
        .join(''),
    )
    .join(
      '',
    )}<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>${path === '/404' ? '<meta name="robots" content="noindex">' : ''}`
  output(
    (path === '/' ? 'index' : path.slice(1)) + '.html',
    template
      .replace('<title>Ashok M</title>', () => meta)
      .replace(
        '<div id="root"></div>',
        () => '<div id="root" data-route="' + path + '">' + html + '</div>',
      ),
  )
}
output('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + base + '/sitemap.xml\n')
output(
  'sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes.map((p) => '<url><loc>' + base + p + '</loc></url>').join('') +
    '</urlset>',
)
output(
  'feed.xml',
  '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Ashok M | Field notes</title><link>' +
    base +
    '/writing</link><description>Economics and capital markets</description>' +
    essays
      .map((e) => {
        const u = base + '/writing/' + e.slug
        return (
          '<item><title>' +
          escape(e.title) +
          '</title><link>' +
          u +
          '</link><guid>' +
          u +
          '</guid><pubDate>' +
          new Date(e.date + ' 00:00 UTC').toUTCString() +
          '</pubDate><description>' +
          escape(e.intro) +
          '</description></item>'
        )
      })
      .join('') +
    '</channel></rss>',
)
for (const p of publications) {
  const key = 'citations/' + p.slug
  const fields = {
    title: p.title,
    author: 'Ashok, M. and Hans, V. Basil',
    journal: p.journal,
    year: p.year,
    volume: p.volume,
    number: p.issue,
    pages: p.pages?.replace('–', '--'),
    doi: p.doi,
    url: p.url,
  }
  output(
    key + '.bib',
    '@article{ashok2025' +
      p.slug +
      ',\n' +
      Object.entries(fields)
        .filter(([, v]) => v)
        .map(([k, v]) => '  ' + k + ' = {' + v + '}')
        .join(',\n') +
      '\n}\n',
  )
  output(
    key + '.ris',
    [
      'TY  - JOUR',
      'AU  - Ashok, M.',
      'AU  - Hans, V. Basil',
      'PY  - 2025',
      'TI  - ' + p.title,
      'JO  - ' + p.journal,
      'VL  - ' + p.volume,
      'IS  - ' + p.issue,
      ...(p.pages ? ['SP  - ' + p.pages.split('–')[0], 'EP  - ' + p.pages.split('–')[1]] : []),
      ...(p.doi ? ['DO  - ' + p.doi] : []),
      'UR  - ' + p.url,
      'ER  - ',
    ].join('\r\n'),
  )
}
output(
  'lab-data.csv',
  'model,period,baseline,scenario\n' +
    models
      .flatMap((m) =>
        Array.from({ length: m.n + 1 }, (_, t) =>
          [
            m.key,
            t,
            (m.reference ? m.reference(t) : m.curve(t, m.base)).toFixed(3),
            m.curve(t, m.start).toFixed(3),
          ].join(','),
        ),
      )
      .join('\n'),
)
output('cv/Ashok-M-Bio.txt', me.bio + '\n' + base)
await cv(false)
await cv(true)
console.log('Rendered', routes.length, 'pages, CVs, feed, citations, sitemap and lab data')
