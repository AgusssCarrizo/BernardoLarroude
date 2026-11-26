// Trámites
export default function Tramites() {
  return (
    <section id="tramites" style={{ padding: '88px 0 72px' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><p className="eyebrow">Servicios al vecino</p><h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Trámites y gestiones</h2></div>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: '700', textDecoration: 'none' }}>Ver todos los trámites<svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
        </div>
        <div className="g4">
          <a className="card" href="#" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px' }}>
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#EEF5D6', color: '#1E7A47', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4M12 10v7M14 11.5c0-.8-.9-1.5-2-1.5s-2 .7-2 1.5.9 1.2 2 1.5 2 .7 2 1.5-.9 1.5-2 1.5-2-.7-2-1.5" /></svg></span>
            <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Tasas municipales</span>
            <span style={{ fontSize: '14px', color: '#4F625E', marginTop: '-8px' }}>Vencimientos, boletas y pagos</span>
          </a>
          <a className="card" href="#" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px' }}>
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#EEF5D6', color: '#1E7A47', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2" /><circle cx="9" cy="12" r="2" /><path d="M14 11h4M14 14h3" /></svg></span>
            <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Licencia de conducir</span>
            <span style={{ fontSize: '14px', color: '#4F625E', marginTop: '-8px' }}>Oficina de Tránsito: turnos y requisitos</span>
          </a>
          <a className="card" href="#" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px' }}>
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#EEF5D6', color: '#1E7A47', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18c2-1 3-4 3-7a5 5 0 0 1 10 0c0 3 1 6 3 7" /><path d="M9 18v2M15 18v2M7 9 4 7M17 9l3-2" /></svg></span>
            <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Guías de ganado</span>
            <span style={{ fontSize: '14px', color: '#4F625E', marginTop: '-8px' }}>Acreditación para productores</span>
          </a>
          <a className="card" href="#" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px' }}>
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#EEF5D6', color: '#1E7A47', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M5 21h14M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z" /></svg></span>
            <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Juzgado de Faltas</span>
            <span style={{ fontSize: '14px', color: '#4F625E', marginTop: '-8px' }}>Consultas, actas y audiencias</span>
          </a>
          <a className="card" href="#" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px' }}>
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#EEF5D6', color: '#1E7A47', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h4l3 3h4a2 2 0 0 0 0-4h-3" /><path d="M7 18h9l5-5-1.5-1.5L15 15M12 3.5a2 2 0 0 1 3 2.6L12 9 9 6.1a2 2 0 0 1 3-2.6z" /></svg></span>
            <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Acción social</span>
            <span style={{ fontSize: '14px', color: '#4F625E', marginTop: '-8px' }}>Programas e inscripciones</span>
          </a>
          <a className="card" href="#" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px' }}>
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#EEF5D6', color: '#1E7A47', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /><path d="M9 14a3 3 0 0 0 3 3" /></svg></span>
            <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Agua potable</span>
            <span style={{ fontSize: '14px', color: '#4F625E', marginTop: '-8px' }}>Planta potabilizadora y horarios</span>
          </a>
          <a className="card" href="#" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px' }}>
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#EEF5D6', color: '#1E7A47', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 20V10l7-5 7 5v10M10 20v-5h4v5" /></svg></span>
            <span className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Impuesto inmobiliario</span>
            <span style={{ fontSize: '14px', color: '#4F625E', marginTop: '-8px' }}>Cuotas y consultas de Rentas</span>
          </a>
          <a className="card" href="#contacto" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', minHeight: '172px', background: '#0B4A45', borderColor: '#0B4A45', color: '#FFFFFF' }}>
            <span style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#A8D02F', color: '#0B4A45', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /><path d="M12 8v3M12 13.5v.01" /></svg></span>
            <span className="disp" style={{ fontSize: '24px', color: '#FFFFFF' }}>Reclamos y sugerencias</span>
            <span style={{ fontSize: '14px', color: '#D6E6DF', marginTop: '-8px' }}>Residuos, alumbrado, calles</span>
          </a>
        </div>
      </div>
    </section>
  )
}
