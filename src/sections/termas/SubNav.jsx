import { Link } from 'react-router-dom'

// Subnavegación Termas
export default function SubNav() {
  return (
    <div style={{ background: '#0B4A45', borderTop: '1px solid rgba(255,255,255,.08)' }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px 24px', minHeight: '56px', flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#FFFFFF', fontWeight: '700', fontSize: '14px' }}><Link to="/" style={{ color: '#CFE0D9', textDecoration: 'none', fontWeight: '600' }}>Inicio</Link><span aria-hidden="true" style={{ color: '#7FA39B' }}>/</span>Termas Larroudé</span>
        <nav className="sub-links" aria-label="Secciones de Termas" style={{ display: 'flex', gap: '22px', flexWrap: 'wrap' }}>
          <a href="#aguas">Aguas termales</a>
          <a href="#piletas">Piletas</a>
          <a href="#spa">Spa</a>
          <a href="#estadia">Estadía</a>
          <a href="#fiesta">Fiesta</a>
          <a href="#visita">Tarifas</a>
        </nav>
      </div>
    </div>
  )
}
