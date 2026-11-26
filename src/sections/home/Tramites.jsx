import { Link } from 'react-router-dom'
import TramiteCard, { RECLAMOS } from '../../components/TramiteCard'
import { TRAMITES } from '../../data/tramites'

// Trámites
export default function Tramites() {
  return (
    <section id="tramites" style={{ padding: '88px 0 72px' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><p className="eyebrow">Servicios al vecino</p><h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Trámites y gestiones</h2></div>
          <Link to="/tramites" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: '700', textDecoration: 'none' }}>Ver todos los trámites<svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
        </div>
        <div className="g4">
          {TRAMITES.map((t) => (
            <TramiteCard key={t.slug} to={`/tramites/${t.slug}`} icon={t.icon} titulo={t.titulo} resumen={t.resumen} />
          ))}
          <TramiteCard {...RECLAMOS} destacada />
        </div>
      </div>
    </section>
  )
}
