import { profile } from '../data.ts'

const sections = ['about', 'projects', 'skills', 'contact']

export default function Nav() {
  const firstName = profile.name.split(' ')[0].toLowerCase()

  return (
    <nav className="sticky top-0 z-10 border-b-2 border-dashed border-pink-light bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <a href="#" className="font-display text-2xl font-black lowercase tracking-tighter text-ink">
          {firstName}<span className="text-accent">.</span>
        </a>
        <ul className="hidden gap-6 md:flex">
          {sections.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
