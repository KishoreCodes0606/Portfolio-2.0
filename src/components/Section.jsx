export default function Section({ id, number, title, intro, tone = '', children }) {
  return (
    <section id={id} className={`section ${tone}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="section-head">
          <span className="section-number" aria-hidden="true">{number}</span>
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
