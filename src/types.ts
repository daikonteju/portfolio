// Shapes of the content in data.ts.
// If you add a new field to your projects, add it here too.

export interface ProjectLink {
  label: string
  url: string
}

export interface Project {
  title: string
  role: string
  description: string
  image: string
  tags: string[]
  links: ProjectLink[]
}
