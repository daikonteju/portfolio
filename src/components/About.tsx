import { about } from '../data.ts'
import Section from './Section.tsx'

export default function About() {
  return (
    <Section id="about" title="About me" scribble="a little bit about who I am">
      <div className="-rotate-[0.6deg] space-y-8 bg-[#fffdf8] p-9 shadow-paper notebook-lines">
        {about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
