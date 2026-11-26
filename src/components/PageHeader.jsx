import { Fragment } from 'react'
import { Link } from 'react-router-dom'

// Encabezado de páginas internas: miga de pan + título + bajada (+ acciones opcionales).
// crumbs: [{ label, to? }] — el último es la página actual.
export default function PageHeader({ crumbs, eyebrow, title, lead, children }) {
  return (
    <section style={{ background: '#0B4A45', color: '#FFFFFF', padding: '28px 0 56px', position: 'relative', overflow: 'hidden' }}>
      <svg aria-hidden="true" viewBox="0 0 600 600" style={{ position: 'absolute', right: '-200px', top: '-260px', width: '560px', height: '560px', opacity: '.12' }}><circle cx="300" cy="300" r="260" fill="none" stroke="#A8D02F" strokeWidth="56" /></svg>
      <div className="wrap" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <nav aria-label="Ubicación" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600' }}>
          {crumbs.map((c, i) => (
            <Fragment key={c.label}>
              {i > 0 && <span aria-hidden="true" style={{ color: '#7FA39B' }}>/</span>}
              {c.to ? (
                <Link to={c.to} style={{ color: '#CFE0D9', textDecoration: 'none' }}>{c.label}</Link>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </Fragment>
          ))}
        </nav>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '760px', marginTop: '18px' }}>
          {eyebrow && <p className="eyebrow" style={{ color: '#A8D02F' }}>{eyebrow}</p>}
          <h1 className="disp h2" style={{ fontSize: '64px', color: '#FFFFFF' }}>{title}</h1>
          {lead && <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#D6E6DF' }}>{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
