import { profile } from '../data.ts'
import { imagePath } from './imagePath.ts'
import Placeholder from './Placeholder.tsx'
import Typewriter from './Typewriter.tsx'

const btn =
  'inline-block rounded-full px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5'

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 text-center md:min-h-[80vh] md:grid-cols-[1.3fr_1fr] md:text-left">
      <div>
        <span className="font-hand text-5xl leading-none text-pink-dark">{profile.greeting}</span>
        <h1 className="mt-1 mb-4 font-display font-black lowercase tracking-tighter text-6xl leading-[0.9] md:text-7xl">
          <Typewriter text={profile.name} />
        </h1>
        <p className="mx-auto max-w-md text-[15px] text-muted md:mx-0">{profile.tagline}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
          <a href="#projects" className={`${btn} bg-accent text-paper shadow-sticker`}>
            See my work
          </a>
          <a href="#contact" className={`${btn} border-2 border-ink text-ink`}>
            Get in touch
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-xs rotate-3 bg-white px-3.5 pt-3.5 pb-12 shadow-paper">
        <div className="gingham-pink absolute -top-3.5 left-1/2 h-8 w-28 -translate-x-1/2 -rotate-4 opacity-90 shadow-sm" />
        {profile.photo ? (
          <img
            src={imagePath(profile.photo)}
            alt={`Photo of ${profile.name}`}
            className="aspect-square w-full object-cover"
          />
        ) : (
          <Placeholder label="Your photo here" className="aspect-square bg-sky" />
        )}
        <span className="absolute inset-x-0 bottom-2 text-center font-hand text-4xl text-pink-dark">
          {profile.photoCaption}
        </span>
      </div>
    </section>
  )
}