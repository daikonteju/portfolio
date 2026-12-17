import { skills } from '../data.ts'
import Section from './Section.tsx'

// Stickers cycle through these colors
const colors = ['bg-sticker-green', 'bg-sticker-yellow', 'bg-sticker-pink']

export default function Skills() {
  return (
    <Section id="skills" title="Skills & tools" scribble="what's in my toolbox">
      <div className="flex flex-wrap gap-3.5">
        {skills.map((skill, i) => (
          <span
            key={skill}
            className={`rounded-lg border-2 border-ink px-4 py-2.5 font-medium shadow-sticker ${colors[i % colors.length]}`}
          >
            {skill}
          </span>
        ))}
      </div>
    </Section>
  )
}
