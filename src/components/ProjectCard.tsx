import { imagePath } from './imagePath.ts'
import Placeholder from './Placeholder.tsx'
import type { Project } from '../types.ts'

interface ProjectCardProps {
  project: Project
  tilt: 'left' | 'right'
}

function youTubeEmbed(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

export default function ProjectCard({ project, tilt }: ProjectCardProps) {
  const { title, role, description, image, video, tags, links } = project
  const activeLinks = links.filter((link) => link.url)
  const embed = video ? youTubeEmbed(video) : null
  const rotation = tilt === 'left' ? '-rotate-[1.2deg]' : 'rotate-[1.2deg]'
  const tape = tilt === 'left' ? 'gingham-pink -rotate-3' : 'gingham-olive rotate-3'

  return (
    <article
      className={`relative flex flex-col bg-white px-4 pt-4 pb-6 shadow-paper transition-transform duration-300 hover:scale-[1.02] hover:rotate-0 ${rotation}`}
    >
      <div className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 opacity-90 shadow-sm ${tape}`} />

      {embed ? (
        <iframe
          src={embed}
          title={`${title} demo`}
          className="mb-3.5 aspect-video w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : video ? (
        <video
          src={`${import.meta.env.BASE_URL}videos/${video}`}
          poster={image ? imagePath(image) : undefined}
          className="mb-3.5 aspect-video w-full bg-black object-contain"
          controls
          playsInline
          preload="metadata"
        />
      ) : image ? (
        <img src={imagePath(image)} alt={title} className="mb-3.5 aspect-[4/3] w-full object-cover" />
      ) : (
        <Placeholder label={`Image for "${title}"`} className="mb-3.5 aspect-[4/3]" />
      )}

      <h3 className="font-display font-black lowercase tracking-tighter text-2xl leading-tight">{title}</h3>
      <span className="mt-1 text-[11px] font-semibold tracking-[0.15em] text-accent uppercase">{role}</span>
      <p className="mt-2 mb-3 text-sm text-muted">{description}</p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full bg-olive-light px-2.5 py-0.5 text-[11px] font-medium text-olive">
            {tag}
          </span>
        ))}
      </div>

      {activeLinks.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1">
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
