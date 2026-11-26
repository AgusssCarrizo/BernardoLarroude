import { Link } from 'react-router-dom'

// Agenda
export default function Agenda() {
  return (
    <section id="agenda" style={{ padding: '80px 0' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><p className="eyebrow">Agenda</p><h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Próximos eventos</h2></div>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: '700', textDecoration: 'none' }}>Ver calendario<svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
        </div>
        <div className="g2">
          <div style={{ display: 'flex', gap: '18px', alignItems: 'center', background: '#FFFFFF', borderRadius: '20px', padding: '18px', border: '1px solid #E2E8DA' }}>
            <div style={{ width: '76px', height: '76px', borderRadius: '16px', background: '#0B4A45', color: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><span className="disp" style={{ fontSize: '36px' }}>06</span><span style={{ fontSize: '11px', fontWeight: '700', color: '#A8D02F', letterSpacing: '.1em' }}>DIC</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}><h3 className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Rural Bike · 8.ª edición</h3><p style={{ margin: '0', fontSize: '14px', color: '#4F625E' }}>Recorridos de 18 a 72 km para cicloturistas, damas, promocionales y elite.</p><span style={{ fontSize: '13px', color: '#1E7A47', fontWeight: '600' }}>Parque Termal Francisco Spinelli</span></div>
          </div>
          <div style={{ display: 'flex', gap: '18px', alignItems: 'center', background: '#FFFFFF', borderRadius: '20px', padding: '18px', border: '1px solid #E2E8DA' }}>
            <div style={{ width: '76px', height: '76px', borderRadius: '16px', background: '#1E7A47', color: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><span className="disp" style={{ fontSize: '36px' }}>20</span><span style={{ fontSize: '11px', fontWeight: '700', color: '#D9EE9A', letterSpacing: '.1em' }}>DIC</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}><h3 className="disp" style={{ fontSize: '24px', color: '#0B4A45' }}>Cierre de inscripción: artesanos y emprendedores</h3><p style={{ margin: '0', fontSize: '14px', color: '#4F625E' }}>Completá el formulario para participar del paseo de la Fiesta.</p><span style={{ fontSize: '13px', color: '#1E7A47', fontWeight: '600' }}>Online o en la Municipalidad</span></div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', background: '#EEF5D6', borderRadius: '20px', padding: '20px 24px', border: '2px solid #A8D02F', flexWrap: 'wrap' }}>
          <div style={{ width: '88px', height: '76px', borderRadius: '16px', background: '#3E1A5B', color: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><span className="disp" style={{ fontSize: '34px' }}>8–9</span><span style={{ fontSize: '11px', fontWeight: '700', color: '#C9E86A', letterSpacing: '.1em' }}>ENE 2027</span></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: '1 1 320px' }}><h3 className="disp" style={{ fontSize: '28px', color: '#0B4A45' }}>7.ª Fiesta Provincial Termas Larroudé</h3><p style={{ margin: '0', fontSize: '14px', color: '#33504A' }}>Pack 2 noches $50.000 · Anticipadas en la Municipalidad y online.</p></div>
          <Link className="btn btn-pet" to="/termas">Más info</Link>
        </div>
      </div>
    </section>
  )
}
