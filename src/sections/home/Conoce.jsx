import { Link } from 'react-router-dom'

// Conocé Larroudé
export default function Conoce() {
  return (
    <section id="conoce" style={{ padding: '88px 0' }}>
      <div className="wrap know-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p className="eyebrow">Conocé Larroudé</p>
          <h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Un pueblo con identidad, tradición y aguas termales</h2>
          <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.7', color: '#4F625E' }}>En el norte de La Pampa, entre campos y lagunas, Bernardo Larroudé crece de la mano de sus familias, sus instituciones y su Parque Termal.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginTop: '6px' }}>
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '18px', border: '1px solid #E2E8DA' }}><span className="disp" style={{ fontSize: '30px', color: '#0B4A45' }}>[AÑO]</span><p style={{ margin: '4px 0 0', fontSize: '13px', color: '#4F625E' }}>Fundación del pueblo</p></div>
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '18px', border: '1px solid #E2E8DA' }}><span className="disp" style={{ fontSize: '30px', color: '#0B4A45' }}>[N.º]</span><p style={{ margin: '4px 0 0', fontSize: '13px', color: '#4F625E' }}>Habitantes</p></div>
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '18px', border: '1px solid #E2E8DA' }}><span className="disp" style={{ fontSize: '30px', color: '#0B4A45' }}>Chapaleufú</span><p style={{ margin: '4px 0 0', fontSize: '13px', color: '#4F625E' }}>Departamento, norte de La Pampa</p></div>
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '18px', border: '1px solid #E2E8DA' }}><span className="disp" style={{ fontSize: '30px', color: '#0B4A45' }}>29–30 °C</span><p style={{ margin: '4px 0 0', fontSize: '13px', color: '#4F625E' }}>Agua termal natural</p></div>
          </div>
          <a className="btn btn-pet" href="#" style={{ alignSelf: 'flex-start', marginTop: '8px' }}>Leer la historia</a>
        </div>
        <div className="mosaic">
          <a href="#" style={{ gridRow: 'span 2', position: 'relative', borderRadius: '24px', overflow: 'hidden', textDecoration: 'none', color: '#FFFFFF', display: 'block' }}>
            <img src="/assets/a8ce9fb19272d294b42c32749ce90a42.jpg" alt="Vista aérea del pueblo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />{' '}
            <span style={{ position: 'absolute', left: '0', right: '0', bottom: '0', padding: '20px', background: 'linear-gradient(to top, rgba(8,58,54,.92), rgba(8,58,54,0))', display: 'flex', flexDirection: 'column', gap: '4px' }}><span className="disp" style={{ fontSize: '28px' }}>Larroudé hoy</span><span style={{ fontSize: '13px', color: '#D6E6DF' }}>Servicios, producción y datos del pueblo</span></span>
          </a>
          <a href="#" style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', textDecoration: 'none', color: '#FFFFFF', display: 'block' }}>
            <img src="/assets/3791781188baa2ea403201f7b54f7ef9.jpg" alt="Vista aérea de la plaza" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />{' '}
            <span style={{ position: 'absolute', left: '0', right: '0', bottom: '0', padding: '16px', background: 'linear-gradient(to top, rgba(8,58,54,.92), rgba(8,58,54,0))' }}><span className="disp" style={{ fontSize: '24px' }}>Historia e identidad</span></span>
          </a>
          <a href="#" style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', textDecoration: 'none', color: '#FFFFFF', display: 'block' }}>
            <img src="/assets/048f59e48f4b235ab91764b71fb8b825.jpg" alt="Escuela Municipal de Básquet" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />{' '}
            <span style={{ position: 'absolute', left: '0', right: '0', bottom: '0', padding: '16px', background: 'linear-gradient(to top, rgba(8,58,54,.92), rgba(8,58,54,0))' }}><span className="disp" style={{ fontSize: '24px' }}>Deportes</span></span>
          </a>
          <Link to="/termas" style={{ gridColumn: 'span 2', position: 'relative', borderRadius: '24px', overflow: 'hidden', textDecoration: 'none', color: '#FFFFFF', display: 'block' }}>
            <img src="/assets/5c589799fb35e19437e8a19074aa1f87.jpg" alt="Vista aérea del Parque Termal" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />{' '}
            <span style={{ position: 'absolute', left: '0', right: '0', bottom: '0', padding: '16px', background: 'linear-gradient(to top, rgba(8,58,54,.92), rgba(8,58,54,0))' }}><span className="disp" style={{ fontSize: '24px' }}>Parque Termal Francisco Spinelli</span></span>
          </Link>
        </div>
      </div>
    </section>
  )
}
