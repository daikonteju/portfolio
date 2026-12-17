interface PlaceholderProps {
  label: string
  className?: string
}

// Grey box shown until you add an image in data.ts
export default function Placeholder({ label, className = '' }: PlaceholderProps) {
  return (
    <div
      className={`flex w-full items-center justify-center bg-paper-dark p-3 text-center text-sm text-muted ${className}`}
    >
      {label}
    </div>
  )
}
