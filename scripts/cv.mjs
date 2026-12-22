import PDFDocument from 'pdfkit'
import { createWriteStream } from 'node:fs'
import { finished } from 'node:stream/promises'
import { teachingRoles, talks } from '../src/data/teaching.js'
import { experienceGroups } from '../src/data/experience.js'
import { qualifications } from '../src/data/qualifications.js'
import { educationTree } from '../src/data/education.js'
import { identity as me } from '../src/data/profile.js'
import { phd, publications, presentations } from '../src/data/research.js'

export async function cv(academic) {
  const pdf = new PDFDocument({
    size: 'A4',
    margin: 0,
    autoFirstPage: false,
    info: {
      Title: me.name + ' | ' + (academic ? 'Academic' : 'Professional') + ' CV',
      Author: me.name,
    },
  })
  const stream = pdf.pipe(
    createWriteStream('dist/cv/Ashok-M-' + (academic ? 'Academic' : 'CV') + '.pdf'),
  )
  let y = 0,
    num = 0
  const line = (s, x, size, font = 'Helvetica', color = '#18334b', w = 500) => {
    pdf
      .fillColor(color)
      .font(font)
      .fontSize(size)
      .text(s.replaceAll('→', ' to '), x, y, { width: w, lineGap: 2 })
    y = pdf.y
  }
  function page(label) {
    pdf.addPage()
    num++
    pdf.rect(0, 0, 596, 102).fill('#102a43')
    y = 20
    line(me.name, 45, 29, 'Times-Roman', 'white')
    line(
      'Research economist   /   Bengaluru, India   /   CFA   ·   FCA',
      46,
      10,
      'Helvetica',
      '#f1c59f',
    )
    line(
      me.email + '     |     mashok21.com     |     ORCID ' + phd.orcid,
      46,
      9,
      'Helvetica',
      '#ffffff',
    )
    pdf.link(46, 73, 125, 15, 'mailto:' + me.email)
    pdf.link(175, 73, 90, 15, me.site)
    pdf.link(265, 73, 160, 15, 'https://orcid.org/' + phd.orcid)
    y = 805
    line(label + '     /     ' + num, 46, 9, 'Helvetica', '#994825')
    y = 121
  }
  const section = (s) => {
    y += 6
    line(s, 46, 17, 'Times-Bold', '#854122')
    y += 5
  }
  function item(title, body, link) {
    const start = y
    line(title, 46, 10.6, 'Helvetica-Bold')
    if (link) pdf.link(46, start, 494, y - start, link)
    if (body) line(body, 46, 10, 'Helvetica', '#354b60')
    y += 9
    if (y > 792) throw Error('CV overflow ' + num + ' ' + title + ' ' + y)
  }
  const roles = experienceGroups.flatMap((g) => g.roles)
  const degree = educationTree.subgroups.flatMap((g) => g.entries).slice(0, 4)
  const teaching = (t) => item(t.title + '  |  ' + t.period, t.institution + ' · ' + t.topic)
  const research = () =>
    item(
      phd.degree + '  |  ' + phd.institution + '  ·  In progress',
      phd.thesis + '. Supervisor: ' + phd.supervisor,
      me.site + '/doctoral-research',
    )
  if (academic) {
    page('Academic CV    /    Research')
    research()
    section('Journal publications')
    publications.forEach((p) => item(p.citation, p.note, p.url))
    section('Conference presentations')
    presentations.forEach((p) => item(p.title, p.venue + ' · ' + p.date, p.certificateUrl))
    page('Academic CV    /    Teaching')
    section('Teaching appointments')
    teachingRoles.forEach(teaching)
    section('Invited sessions and academic service')
    talks.forEach((t) => item(t.title, t.venue + ' · ' + t.date))
  }
  page('Professional experience')
  section('Current engagements')
  roles
    .filter((r) => r.status === 'current')
    .forEach((r) =>
      item(r.title + '  |  ' + r.period, r.employer + '. ' + r.description, r.path && me.site + r.path),
    )
  section('Previous appointments')
  roles
    .filter((r) => r.status === 'past')
    .sort((a, b) => Number(b.period.match(/\d{4}/)[0]) - Number(a.period.match(/\d{4}/)[0]))
    .forEach((r) => item(r.title + '  |  ' + r.period, r.employer + '. ' + r.description))
  page('Education and qualifications')
  section('University education')
  degree.forEach((d) => item(d.title, d.issuer + ' · ' + d.date))
  section('Professional credentials')
  qualifications.forEach((q) => item(q.title, q.meta + (q.note ? ' · ' + q.note : ''), q.url))
  if (!academic) {
    section('Current teaching')
    teachingRoles.filter((t) => t.status === 'current').forEach(teaching)
  }
  section('Research and teaching resources')
  item(
    'Austrian Process',
    'An interactive model of capital structure, interest-rate data and a research assistant grounded in primary texts.',
    'https://www.austrianprocess.com',
  )
  item('Research portfolio and publications', 'mashok21.com/research', me.site + '/research')
  pdf.end()
  await finished(stream)
}
