import { Link } from 'react-router-dom'

const cardStyle = { padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px' }
const iconBox = { width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }

// Tarjeta de trámite. Con `destacada` usa el fondo petróleo (p. ej. Reclamos).
export default function TramiteCard({ to, icon, titulo, resumen, destacada = false }) {
  return (
    <Link
      className="card"
      to={to}
      style={destacada ? { ...cardStyle, background: '#0B4A45', borderColor: '#0B4A45', color: '#FFFFFF' } : cardStyle}
    >
      <span style={{ ...iconBox, background: destacada ? '#A8D02F' : '#EEF5D6', color: destacada ? '#0B4A45' : '#1E7A47' }}>
        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
      </span>
      <span className="disp" style={{ fontSize: '24px', color: destacada ? '#FFFFFF' : '#0B4A45' }}>{titulo}</span>
      <span style={{ fontSize: '14px', color: destacada ? '#D6E6DF' : '#4F625E', marginTop: '-8px' }}>{resumen}</span>
    </Link>
  )
}

export const RECLAMOS = {
  to: '/#contacto',
  titulo: 'Reclamos y sugerencias',
  resumen: 'Residuos, alumbrado, calles',
  icon: <><path d="M4 5h16v11H9l-5 4z" /><path d="M12 8v3M12 13.5v.01" /></>,
}
