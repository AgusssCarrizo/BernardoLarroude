import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

// Los links con "#" llevan a una sección de la página de inicio (desde cualquier página).
const NAV = [
  { label: 'Trámites', to: '/tramites' },
  { label: 'Noticias', to: '/#noticias' },
  { label: 'Agenda', to: '/#agenda' },
  { label: 'Termas', to: '/termas' },
  { label: 'Conocé Larroudé', to: '/#conoce' },
  { label: 'Contacto', to: '/#contacto' },
]

// "/tramites" queda activo también en "/tramites/licencia-de-conducir"; los links a secciones (#) nunca
const isActive = (to, pathname) => !to.includes('#') && (pathname === to || pathname.startsWith(to + '/'))

const CardIcon = () => (
  <svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg>
)

// Navegación
export default function Header() {
  const { pathname, key } = useLocation()
  const [open, setOpen] = useState(false)

  // Cerrar el menú al navegar (incluye saltos a #seccion)
  useEffect(() => setOpen(false), [key])

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="site-header">
        <div className="wrap header-bar">
          <Link to="/" className="header-logo" aria-label="Municipalidad de Bernardo Larroudé, inicio">
            <img src="/assets/afc3f75ae1fae8b2f029824e7d7b53ab.png" alt="" />
            <span className="header-logo-text">
              <span className="header-logo-kicker">Municipalidad de</span>
              <span className="disp header-logo-name">Bernardo Larroudé</span>
            </span>
          </Link>

          <nav id="menu-principal" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Principal">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} aria-current={isActive(item.to, pathname) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
            <div className="nav-cta">
              <Link className="btn btn-lima" to="/tramites/tasas-municipales"><CardIcon />Pagar tasas</Link>
            </div>
          </nav>

          <div className="header-actions">
            <Link className="btn btn-lima header-cta" to="/tramites/tasas-municipales"><CardIcon />Pagar tasas</Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="menu-principal"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setOpen((o) => !o)}
            >
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>
      {open && <div className="nav-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
    </>
  )
}
