import SectionHeader from '../components/SectionHeader'

export default function NotFound() {
  return (
    <div className="page">
      <div className="container">
        <SectionHeader
          eyebrow="404"
          title="Page not found"
          intro="That page doesn't exist, or the link may be out of date."
        />
        <p>
          Try the <a href="/">homepage</a>, or one of the sections in the nav above:{' '}
          <a href="/experience">Experience</a>, <a href="/qualifications">Qualifications</a> or{' '}
          <a href="/research">Research</a>.
        </p>
      </div>
    </div>
  )
}
