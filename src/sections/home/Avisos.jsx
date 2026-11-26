// Avisos
export default function Avisos() {
  return (
    <section aria-labelledby="avisos-t" style={{ position: 'relative', marginTop: '-84px', zIndex: '2' }}>
      <div className="wrap">
        <div style={{ background: '#FFFFFF', borderRadius: '24px', boxShadow: '0 18px 40px rgba(11,74,69,.12)', padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 id="avisos-t" className="eyebrow">Avisos de la semana</h2>
          <div className="g3">
            <a href="#noticias" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', textDecoration: 'none', color: '#10302C', padding: '12px', borderRadius: '14px', background: '#F4F6EC' }}>
              <span style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#0B4A45', color: '#A8D02F', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2" /><circle cx="9" cy="12" r="2" /><path d="M14 11h4M14 14h3" /></svg></span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><b style={{ fontSize: '15px' }}>Tránsito: hoy sin licencias</b><span style={{ fontSize: '13px', color: '#4F625E' }}>Miércoles 25 y jueves 26 de noviembre no se emiten licencias de conducir.</span></span>
            </a>
            <a href="#noticias" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', textDecoration: 'none', color: '#10302C', padding: '12px', borderRadius: '14px', background: '#F4F6EC' }}>
              <span style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#1E7A47', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 16a4 4 0 0 1-.6-8A6 6 0 0 1 18 8.5a3.5 3.5 0 0 1-.5 7.5" /><path d="M9 19l-1 2M13 19l-1 2M17 19l-1 2" /></svg></span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><b style={{ fontSize: '15px' }}>Pronóstico de lluvias</b><span style={{ fontSize: '13px', color: '#4F625E' }}>Evitá sacar residuos, escombros y ramas a la vía pública.</span></span>
            </a>
            <a href="#tramites" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', textDecoration: 'none', color: '#10302C', padding: '12px', borderRadius: '14px', background: '#F4F6EC' }}>
              <span style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#A8D02F', color: '#0B4A45', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" /></svg></span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><b style={{ fontSize: '15px' }}>Tasas municipales</b><span style={{ fontSize: '13px', color: '#4F625E' }}>Próximo vencimiento: [FECHA]. Pagá online o en la Municipalidad.</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
