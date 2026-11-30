import { PawIcon } from './icons'

export default function SectionHeading({ eyebrow, title, text, align = 'center', light = false }) {
  return (
    <header className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''} reveal`}>
      {eyebrow && (
        <span className="eyebrow">
          <PawIcon size={14} /> {eyebrow}
        </span>
      )}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  )
}
