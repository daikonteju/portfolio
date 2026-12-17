import type { Project } from './types.ts'

export const profile = {
  name: 'Tejasvi Annamaraju',
  greeting: "hello, I'm",
  tagline:
    '',
  photo: 'teju.JPG',
  photoCaption: "me",
  email: 'Tejasvi.Annamaraju@UTDallas.edu',
  github: 'https://github.com/daikonteju',
  linkedin: 'https://www.linkedin.com/in/tejasvi-annamaraju-188788302/',
}

export const about: string[] = [
  "I'm a junior studying Computer Science at UT Dallas. I love working at the intersection of creativity and code, and I care a lot about building things that tell meaningful stories and resonate with people. My recent projects, Memoir and Memorabilia, are both centered on preserving memories and storytelling, which has let my creative side shine.",
  "I've worked full-stack on most of my projects and want to keep growing as a full-stack developer. On the research side, I'm interested in Human-Computer Interaction and Computer Vision.",
  "Outside of class, I'm a Design Officer for ACM Archives, a division of ACM UTD, where I design layouts for our annual magazine and yearbook that capture important moments.",
]

export const projects: Project[] = [
  {
    title: 'Memoir',
    role: 'Full-Stack Developer · ACM Projects',
    description:
      'A mobile app that digitizes handwritten cards and letters into searchable digital records, so users can scan, organize, and revisit the moments that matter most.',
    image: 'memoir.png',
    tags: ['React Native', 'TypeScript', 'Python', 'Supabase', 'OpenAI', 'Google Cloud Vision', 'Figma'],
    links: [
      { label: 'GitHub', url: 'https://github.com/acm-projects/Memoir' },
      { label: 'Figma', url: 'https://www.figma.com/design/wx8xLug645xQg3BZL3oapy/Memoir-2?node-id=0-1&t=qEkQlBByr1dYowD1-1' },
      { label: 'Demo', url: 'https://canva.link/acoadgbyi0zjne2' },
    ],
  },
  {
    title: 'Memorabilia',
    role: 'Full-Stack Developer · WEHack 2026',
    description:
      'An AI-powered archive built at WEHack 2026 that preserves and shares the stories of immigrants across time. A retrieval agent surfaces relevant stories by time period and community, and an interactive map and personal timeline let users explore where stories come from. The more people contribute, the richer the archive becomes.',
    image: 'memorabilia.png',
    tags: ['React', 'Supabase', 'OpenAI', 'Mapbox', 'Figma', 'AI Agents'],
    links: [
      { label: 'GitHub', url: 'https://github.com/mahashanawaz/memorabilia' },
      { label: 'Figma', url: 'https://www.figma.com/design/6613pWeFV9q6purQlCeCV8/WEHACK26?node-id=0-1&t=MqXNmJDSLxPzGMXG-1' },
      { label: 'Devpost', url: 'https://devpost.com/software/memorabilia' },
    ],
  },
  {
    title: 'ACM Archives Yearbook',
    role: 'Design Officer · ACM Archives',
    description:
      "Designed layouts for ACM's annual magazine and yearbook, establishing visual hierarchy, grid structure, and typography across spreads. I curate color palettes and type pairings for brand consistency and work with officers, photographers, and writers to deliver print-ready layouts on tight deadlines.",
    image: 'acm.png',
    tags: ['Canva', 'Editorial Design', 'Typography', 'Layout', 'Branding'],
    links: [
      { label: 'Canva', url: 'https://canva.link/jnt82zq7ousrr5b' },
    ],
  },
]

export const skills: string[] = [
  'React',
  'React Native',
  'TypeScript',
  'JavaScript',
  'Python',
  'Java',
  'SQL',
  'HTML & CSS',
  'Tailwind CSS',
  'Supabase',
  'OpenAI API',
  'Figma',
  'Canva',
  'UI/UX Design',
]