import { useState } from 'react'
import { FaLinkedin, FaGithub, FaOrcid, FaInstagram, FaYoutube, FaLink } from 'react-icons/fa'
import { identity as me } from '../data/profile'
import { phd } from '../data/research'

export function Profiles({ business = false }) {
  const profiles = business
    ? [
        ['LinkedIn', FaLinkedin, 'https://www.linkedin.com/company/mannheim-capital/'],
        ['Instagram', FaInstagram, 'https://www.instagram.com/mannheimcapital/'],
        ['YouTube', FaYoutube, 'https://www.youtube.com/@MannheimCapital'],
      ]
    : [
        ['LinkedIn', FaLinkedin, me.linkedin],
        ['GitHub', FaGithub, me.github],
        ['ORCID', FaOrcid, 'https://orcid.org/' + phd.orcid],
      ]
  return profiles.map(([label, Icon, url]) => (
    <a className="profile-link" rel={business ? undefined : 'me'} href={url} key={label}>
      <Icon aria-hidden="true" />
      {label}
    </a>
  ))
}

export function Share({ path }) {
  const [status, setStatus] = useState('')
  const url = new URL(path, me.site).href
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('Link copied')
    } catch {
      setStatus(url)
    }
  }
  return (
    <div className="actions share-links">
      <a
        className="profile-link"
        target="_blank"
        rel="noopener noreferrer"
        href={'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)}
      >
        <FaLinkedin aria-hidden="true" />
        Share on LinkedIn
      </a>
      <button type="button" className="profile-link" onClick={copy}>
        <FaLink aria-hidden="true" />
        Copy link
      </button>
      <span role="status">{status}</span>
    </div>
  )
}
