import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio.js'
import { loadResume } from '../lib/resume.js'

// Shared by every resume link so the file is fetched once per visit.
let request

export function useResumeLink() {
  const [resume, setResume] = useState({ href: profile.resume, missing: false })

  useEffect(() => {
    let active = true
    request ??= loadResume(profile.resume).then(({ blob, missing }) => ({
      href: blob ? URL.createObjectURL(blob) : profile.resume,
      missing,
    }))
    request.then((result) => { if (active) setResume(result) })
    return () => { active = false }
  }, [])

  const onClick = (event) => {
    if (!resume.missing) return
    event.preventDefault()
    window.alert(`The resume file is unavailable right now. Please email ${profile.email} for a copy.`)
  }

  return { href: resume.href, download: profile.resumeFileName, onClick }
}
