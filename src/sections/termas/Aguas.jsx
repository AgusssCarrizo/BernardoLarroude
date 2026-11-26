// Aguas
export default function Aguas() {
  return (
    <section id="aguas" style={{ padding: '88px 0' }}>
      <div className="wrap split" style={{ gap: '56px', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <p className="eyebrow">Aguas termales</p>
          <h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Mineromedicinales, ricas en cloruros y sulfatos</h2>
          <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.7', color: '#4F625E' }}>Con sales de sodio y potasio, surgen a unos 29–30 °C y están indicadas para aliviar dolencias del cuerpo y de la piel.</p>
          <div className="g2" style={{ gap: '10px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#0B4A45', color: '#FFFFFF', borderRadius: '12px', padding: '12px 16px', fontSize: '14px', fontWeight: '600' }}><svg className="ico" style={{ width: '18px', height: '18px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>Contracturas</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#0B4A45', color: '#FFFFFF', borderRadius: '12px', padding: '12px 16px', fontSize: '14px', fontWeight: '600' }}><svg className="ico" style={{ width: '18px', height: '18px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>Lumbalgia</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#0B4A45', color: '#FFFFFF', borderRadius: '12px', padding: '12px 16px', fontSize: '14px', fontWeight: '600' }}><svg className="ico" style={{ width: '18px', height: '18px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>Artrosis y artritis</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#0B4A45', color: '#FFFFFF', borderRadius: '12px', padding: '12px 16px', fontSize: '14px', fontWeight: '600' }}><svg className="ico" style={{ width: '18px', height: '18px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>Psoriasis y eczemas</span>
          </div>
          <p style={{ margin: '0', fontSize: '13px', color: '#4F625E' }}>Ante cualquier tratamiento, consultá a tu médico.</p>
        </div>
        <img src="/assets/0a7eb5a08460498a6537b11b3bf4fafb.jpg" alt="Vapor sobre el agua termal entre la arboleda" style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '32px 32px 120px 32px' }} />
      </div>
    </section>
  )
}
