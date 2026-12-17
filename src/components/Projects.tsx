import { projects } from '../data.ts'
import ProjectCard from './ProjectCard.tsx'
import Section from './Section.tsx'

export default function Projects() {
  return (
    <Section id="projects" title="Projects" scribble="things I've designed and built">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} tilt={i % 2 === 0 ? 'left' : 'right'} />
        ))}
      </div>
    </Section>
  )
}
