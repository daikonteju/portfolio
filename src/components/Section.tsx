import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title?: string
  scribble?: string
  className?: string
  children: ReactNode
}

export default function Section({ id, title, scribble, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`mx-auto max-w-5xl scroll-mt-16 px-6 py-20 ${className}`}>
      {title && <h2 className="mb-1 font-display font-black lowercase tracking-tighter text-5xl">{title}</h2>}
      {scribble && (
        <span className="mb-9 block font-hand text-4xl leading-tight text-pink-dark">{scribble}</span>
      )}
      {children}
    </section>
  )
}
