import { useEffect, useRef, useState } from 'react'

interface TypewriterProps {
  text: string
  speed?: number // milliseconds per letter
  startDelay?: number // milliseconds before typing starts
}

export default function Typewriter({ text, speed = 90, startDelay = 300 }: TypewriterProps) {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(reduceMotion ? text.length : 0)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  // Watch whether the name is on screen.
  useEffect(() => {
    if (reduceMotion || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.6 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [reduceMotion])

  // Type it out each time it comes into view; clear it when it leaves.
  useEffect(() => {
    if (reduceMotion) return
    if (!visible) {
      setCount(0)
      return
    }
    let i = 0
    let timer: number
    const typeNext = () => {
      i += 1
      setCount(i)
      if (i < text.length) timer = window.setTimeout(typeNext, speed)
    }
    timer = window.setTimeout(typeNext, startDelay)
    return () => window.clearTimeout(timer)
  }, [visible, text, speed, startDelay, reduceMotion])

  const done = count >= text.length

  return (
    // The invisible full text holds the space so the page doesn't jump while typing.
    <span ref={ref} className="relative inline-block" aria-label={text}>
      <span className="invisible" aria-hidden="true">{text}</span>
      <span className="absolute inset-0" aria-hidden="true">
        {text.slice(0, count)}
        <span
          className={`ml-1 inline-block w-[3px] bg-accent align-baseline ${done ? 'animate-pulse' : ''}`}
          style={{ height: '0.8em' }}
        />
      </span>
    </span>
  )
}