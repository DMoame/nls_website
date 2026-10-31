export default function SectionHead({ eyebrow, title, lede, align = 'left', className = '' }) {
  return (
    <div
      className={`section-head ${align === 'center' ? 'section-head--center' : ''} ${className}`.trim()}
    >
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
      </div>
      {lede ? <p className="lede">{lede}</p> : null}
    </div>
  )
}
