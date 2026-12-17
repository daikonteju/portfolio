export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  title: string
  role: string
  description: string
  image: string
  video?: string
  tags: string[]
  links: ProjectLink[]
}