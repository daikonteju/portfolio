import { imagePath } from './imagePath.ts'
import Placeholder from './Placeholder.tsx'
import type { Project } from '../types.ts'

interface ProjectCardProps {
  project: Project
  tilt: 'left' | 'right'
}

export default function ProjectCard({ project, tilt }: ProjectCardProps) {
  const { title, role, description, image, tags, links } = project
  // Only show links that have a URL filled in
  const activeLinks = links.filter((link) => link.url)
  const rotation = tilt === 'left' ? '-rotate-[1.2deg]' : 'rotate-[1.2deg]'

  return (
    <article
      className={`bg-white px-4 pt-4 pb-6 shadow-paper transition-transform duration-300 hover:scale-[1.02] hover:rotate-0 ${rotation}`}
    >
      {image ? (
        <img src={imagePath(image)} alt={title} className="mb-3.5 aspect-[4/3] w-full object-cover" />
      ) : (
        <Placeholder label={`Image for "${title}"`} className="mb-3.5 aspect-[4/3]" />
      )}

      <h3 className="font-serif text-2xl">{title}</h3>
      <span className="font-hand text-xl text-accent">{role}</span>
      <p className="mt-2 mb-3 text-[0.95rem] text-muted">{description}</p>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-paper-dark px-2.5 py-0.5 text-xs">
            {tag}
          </span>
        ))}
      </div>

      {activeLinks.length > 0 && (
        <div className="flex gap-4">
          {activeLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-accent hover:underline"
            >
              {link.label} →
            </a>
          ))}
        </div>
      )}
    </article>
  )
}
