import { profile } from '../data.ts'
import Section from './Section.tsx'

export default function Contact() {
  const socials = [
    { label: 'LinkedIn', url: profile.linkedin },
    { label: 'GitHub', url: profile.github },
  ].filter((s) => s.url)

  return (
    <Section id="contact" title="Let's connect" scribble="say hi anytime!" className="text-center">
      <p className="mb-2.5">
        <a href={`mailto:${profile.email}`} className="text-accent underline">
          {profile.email}
        </a>
      </p>
      <p className="text-muted">
        {socials.map((s, i) => (
          <span key={s.label}>
            {i > 0 && ' · '}
            <a href={s.url} target="_blank" rel="noreferrer" className="text-accent underline">
              {s.label}
            </a>
          </span>
        ))}
      </p>
    </Section>
  )
}
