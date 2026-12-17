import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title?: string
  scribble?: string
  className?: string
  children: ReactNode
}

// Shared wrapper so every section has the same width, spacing, and heading style.
export default function Section({ id, title, scribble, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`mx-auto max-w-5xl scroll-mt-16 px-6 py-20 ${className}`}>
      {title && <h2 className="mb-2 font-serif text-4xl">{title}</h2>}
      {scribble && (
        <span className="mb-9 block font-hand text-2xl text-accent">{scribble}</span>
      )}
      {children}
    </section>
  )
}
