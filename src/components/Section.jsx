/**
 * Agrupa conteúdo sob um cabeçalho editorial consistente.
 */
export default function Section({ id, title, kicker, subtitle, children, action, className = '' }) {
  return (
    <section id={id} className={`content-section ${className}`.trim()}>
      <div className="section-heading">
        <div className="section-heading-copy">
          <span className="eyebrow">{kicker}</span>
          <h2>{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
        {action && <div className="section-action">{action}</div>}
      </div>
      {children}
    </section>
  )
}
