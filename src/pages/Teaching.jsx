import SectionHeader from '../components/SectionHeader'
import Section from '../components/Section'
import EntryList from '../components/EntryList'
import EntryGroupTree from '../components/EntryGroupTree'
import ExternalLink from '../components/ExternalLink'
import PositionRow from '../components/PositionRow'
import Recommendations from '../components/Recommendations'
import { pedagogyNote, teachingRoles, talks } from '../data/teaching'
import { teachingRecommendations } from '../data/recommendations'

function TeachingPositionRow(role) {
  return (
    <PositionRow
      title={role.title}
      topic={role.topic}
      institution={role.institution}
      period={role.period}
      description={role.description}
    />
  )
}

// Groups past roles by their start year (first 4-digit year found in the
// period string) so the Past section reads as a tree, most recent year
// first, rather than one long flat list. Keeps each role's own fields
// (title/institution/period/description) so EntryGroupTree can render them
// with the same PositionRow used for Current roles, rather than the
// generic issuer/date credential row it defaults to.
function groupPastRolesByYear(roles) {
  const groups = []
  for (const role of roles) {
    const year = role.period.match(/\d{4}/)?.[0] ?? role.period
    let group = groups.find((g) => g.theme === year)
    if (!group) {
      group = { theme: year, entries: [] }
      groups.push(group)
    }
    group.entries.push(role)
  }
  return groups.sort((a, b) => b.theme.localeCompare(a.theme))
}

function RoleList({ roles, label }) {
  if (roles.length === 0) return null
  return (
    <Section title={label}>
      <EntryList items={roles}>{TeachingPositionRow}</EntryList>
    </Section>
  )
}

function TalkList({ items }) {
  if (items.length === 0) return null
  return (
    <Section title="Talks & Invited Sessions">
      <EntryList items={items} itemKey={(talk) => `${talk.title}-${talk.venue}`}>
        {(talk) => (
          <>
            <span className="entry__title">
              {talk.url ? <ExternalLink href={talk.url}>{talk.title}</ExternalLink> : talk.title}
            </span>
            <span className="entry__meta">{talk.date}</span>
            <div className="entry__note">
              <strong>{talk.venue}</strong>. {talk.description}
            </div>
          </>
        )}
      </EntryList>
    </Section>
  )
}

export default function Teaching() {
  const current = teachingRoles.filter((r) => r.status === 'current')
  const past = teachingRoles.filter((r) => r.status === 'past')
  const pastTree = { theme: 'Past', subgroups: groupPastRolesByYear(past) }

  return (
    <div className="page">
      <div className="container">
        <SectionHeader
          eyebrow="Academia"
          title="Current and past teaching roles"
          intro={pedagogyNote}
        />
        <div className="actions">
          <a href="/cv/Ashok-M-Academic.pdf">Academic CV (PDF)</a>
          <a href="/lab#timing">Classroom exercise</a>
          <a href="/contact">Invite me to teach</a>
        </div>
        <RoleList roles={current} label="Current" />
        {past.length > 0 ? <EntryGroupTree group={pastTree} renderEntry={TeachingPositionRow} /> : null}
        <TalkList items={talks} />
        <Section title="What learners say">
          <Recommendations items={teachingRecommendations} />
        </Section>
      </div>
    </div>
  )
}
