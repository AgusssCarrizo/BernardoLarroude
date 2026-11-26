import { Link } from 'react-router-dom'

// Termas
export default function TermasPromo() {
  return (
    <section style={{ padding: '0 0 88px' }}>
      <div className="wrap">
        <div className="split" style={{ borderRadius: '32px', overflow: 'hidden', background: '#083A36' }}>
          <div style={{ padding: '56px', display: 'flex', flexDirection: 'column', gap: '22px', color: '#FFFFFF' }}>
            <span className="pill" style={{ background: '#A8D02F', color: '#0B4A45', alignSelf: 'flex-start' }}>Orgullo de nuestro pueblo</span>
            <h2 className="disp h2" style={{ fontSize: '72px', color: '#FFFFFF' }}>Termas de <span style={{ color: '#A8D02F' }}>Larroudé</span></h2>
            <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#D6E6DF' }}>Aguas mineromedicinales a 29–30 °C, piletas cubiertas y al aire libre, spa, cabañas, camping y gastronomía en el Parque Termal «Francisco Spinelli».</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', padding: '6px 12px', borderRadius: '999px', background: 'rgba(255,255,255,.1)' }}>Piletas</span>
              <span style={{ fontSize: '13px', padding: '6px 12px', borderRadius: '999px', background: 'rgba(255,255,255,.1)' }}>Spa</span>
              <span style={{ fontSize: '13px', padding: '6px 12px', borderRadius: '999px', background: 'rgba(255,255,255,.1)' }}>Cabañas</span>
              <span style={{ fontSize: '13px', padding: '6px 12px', borderRadius: '999px', background: 'rgba(255,255,255,.1)' }}>Camping</span>
              <span style={{ fontSize: '13px', padding: '6px 12px', borderRadius: '999px', background: 'rgba(255,255,255,.1)' }}>Restaurante</span>
            </div>
            <Link className="btn btn-lima" to="/termas" style={{ alignSelf: 'flex-start' }}>Conocé las Termas<svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
          </div>
          <img src="/assets/c0f87aa4f43bb625b54ee65fe00544e9.jpg" alt="Pileta termal al aire libre rodeada de parque" style={{ width: '100%', height: '100%', minHeight: '360px', objectFit: 'cover' }} />
        </div>
      </div>
    </section>
  )
}
