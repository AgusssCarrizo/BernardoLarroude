// Servicios
export default function Servicios() {
  return (
    <section style={{ position: 'relative', marginTop: '-48px', zIndex: '2' }}>
      <div className="wrap g4">
        <a className="card" href="#piletas" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 14px 30px rgba(11,74,69,.08)' }}>
          <svg className="ico" style={{ width: '28px', height: '28px', color: '#1E7A47' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c2 0 2-1.5 4-1.5S8 12 10 12s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 17c2 0 2-1.5 4-1.5S8 17 10 17s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 9V4a2 2 0 0 1 4 0M16 9V4" /></svg>
          <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Piletas</span><span style={{ fontSize: '14px', color: '#4F625E' }}>Cubierta climatizada y al aire libre</span>
        </a>
        <a className="card" href="#spa" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 14px 30px rgba(11,74,69,.08)' }}>
          <svg className="ico" style={{ width: '28px', height: '28px', color: '#1E7A47' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20c-4 0-8-2-8-6 3 0 6 1 8 4 2-3 5-4 8-4 0 4-4 6-8 6zM12 18c-2-3-2-7 0-12 2 5 2 9 0 12z" /></svg>
          <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Spa</span><span style={{ fontSize: '14px', color: '#4F625E' }}>Hidromasajes y terapias</span>
        </a>
        <a className="card" href="#estadia" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 14px 30px rgba(11,74,69,.08)' }}>
          <svg className="ico" style={{ width: '28px', height: '28px', color: '#1E7A47' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 20V10l7-6 7 6v10M10 20v-5h4v5" /></svg>
          <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Cabañas</span><span style={{ fontSize: '14px', color: '#4F625E' }}>Y zona de camping</span>
        </a>
        <a className="card" href="#estadia" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 14px 30px rgba(11,74,69,.08)' }}>
          <svg className="ico" style={{ width: '28px', height: '28px', color: '#1E7A47' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 1-3 4-3 8h3" /></svg>
          <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Gastronomía</span><span style={{ fontSize: '14px', color: '#4F625E' }}>Restaurante, desayuno y merienda</span>
        </a>
      </div>
    </section>
  )
}
