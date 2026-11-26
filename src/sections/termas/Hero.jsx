// Hero Termas
export default function Hero() {
  return (
    <section style={{ background: '#0B4A45', color: '#FFFFFF', position: 'relative', overflow: 'hidden', padding: '64px 0 96px' }}>
      <svg aria-hidden="true" viewBox="0 0 600 600" style={{ position: 'absolute', right: '-200px', top: '-220px', width: '620px', height: '620px', opacity: '.12' }}><circle cx="300" cy="300" r="260" fill="none" stroke="#A8D02F" strokeWidth="56" /></svg>
      <div className="wrap hero-grid" style={{ position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: '0' }}>
          <span style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '999px', background: 'rgba(255,255,255,.1)', fontSize: '13px', fontWeight: '600' }}><svg className="ico" style={{ width: '15px', height: '15px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>Parque Termal «Francisco Spinelli»</span>
          <h1 className="disp h1" style={{ fontSize: '92px', color: '#FFFFFF' }}>Sumergite en <span style={{ color: '#A8D02F' }}>aguas termales</span> de La Pampa</h1>
          <p style={{ margin: '0', fontSize: '18px', lineHeight: '1.6', color: '#D6E6DF', maxWidth: '540px' }}>Aguas mineromedicinales a 29–30 °C, spa, cabañas, camping y mucho verde para toda la familia.</p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a className="btn btn-lima" href="#visita">Planificá tu visita</a>
            <a className="btn btn-ghost" href="#aguas">Conocé las aguas</a>
          </div>
        </div>
        <div className="hero-media" style={{ position: 'relative', justifySelf: 'center', width: '100%', maxWidth: '480px' }}>
          <img src="/assets/c0f87aa4f43bb625b54ee65fe00544e9.jpg" alt="Personas disfrutando de la pileta termal al aire libre" style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: '32px 32px 32px 120px', boxShadow: '0 30px 60px rgba(0,0,0,.28)' }} />
          <div style={{ position: 'absolute', left: '-28px', bottom: '36px', display: 'flex', alignItems: 'center', gap: '12px', background: '#FFFFFF', color: '#10302C', borderRadius: '18px', padding: '12px 18px 12px 12px', boxShadow: '0 14px 30px rgba(0,0,0,.2)' }}>
            <span style={{ width: '44px', height: '44px', borderRadius: '999px', background: '#E1F1F4', color: '#155E6B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.5V5a2 2 0 0 1 4 0v8.5a4 4 0 1 1-4 0z" /><path d="M12 9v6" /></svg></span>
            <span style={{ display: 'flex', flexDirection: 'column' }}><span className="disp" style={{ fontSize: '26px', color: '#0B4A45' }}>29–30 °C</span><span style={{ fontSize: '12px', color: '#4F625E' }}>Agua termal natural</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}
