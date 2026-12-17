import { profile } from '../data.ts'
import { imagePath } from './imagePath.ts'
import Placeholder from './Placeholder.tsx'

const btn =
  'inline-block rounded-full px-6 py-3 font-medium transition-transform hover:-translate-y-0.5'

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 text-center md:min-h-[80vh] md:grid-cols-[1.3fr_1fr] md:text-left">
      <div>
        <span className="font-hand text-3xl text-accent">{profile.greeting}</span>
        <h1 className="mt-2 mb-4 font-serif text-5xl leading-tight md:text-6xl">
          {profile.name}
        </h1>
        <p className="mx-auto max-w-md text-lg text-muted md:mx-0">{profile.tagline}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
          <a href="#projects" className={`${btn} bg-ink text-paper`}>
            See my work
          </a>
          <a href="#contact" className={`${btn} border-[1.5px] border-ink text-ink`}>
            Get in touch
          </a>
        </div>
      </div>

      {/* Polaroid photo */}
      <div className="relative mx-auto w-full max-w-xs rotate-3 bg-white px-3.5 pt-3.5 pb-12 shadow-paper">
        <div className="absolute -top-3.5 left-1/2 h-8 w-28 -translate-x-1/2 -rotate-4 bg-tape shadow-sm" />
        {profile.photo ? (
          <img
            src={imagePath(profile.photo)}
            alt={`Photo of ${profile.name}`}
            className="aspect-square w-full object-cover"
          />
        ) : (
          <Placeholder label="Your photo here" className="aspect-square" />
        )}
        <span className="absolute inset-x-0 bottom-3 text-center font-hand text-2xl">
          {profile.photoCaption}
        </span>
      </div>
    </section>
  )
}
