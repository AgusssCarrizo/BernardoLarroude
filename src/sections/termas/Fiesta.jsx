// Fiesta
export default function Fiesta() {
  return (
    <section id="fiesta" style={{ padding: '80px 0 0' }}>
      <div className="wrap">
        <div style={{ background: '#3E1A5B', color: '#FFFFFF', borderRadius: '32px', padding: '48px', display: 'flex', gap: '32px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', position: 'relative', overflow: 'hidden' }}>
          <svg aria-hidden="true" viewBox="0 0 600 600" style={{ position: 'absolute', right: '280px', bottom: '-300px', width: '520px', height: '520px', opacity: '.16' }}><circle cx="300" cy="300" r="260" fill="none" stroke="#A8D02F" strokeWidth="56" /></svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: '1 1 420px', position: 'relative' }}>
            <span className="pill" style={{ background: '#A8D02F', color: '#0B4A45', alignSelf: 'flex-start' }}>Próximo evento</span>
            <h2 className="disp h2" style={{ fontSize: '72px' }}>7.ª Fiesta Provincial <span style={{ color: '#C9E86A' }}>Termas Larroudé</span></h2>
            <p style={{ margin: '0', fontSize: '15px', color: '#E9DDF0' }}>8 y 9 de enero de 2027 · Parque Termal · Anticipadas en venta</p>
          </div>
          <div style={{ background: '#FFFFFF', color: '#10302C', borderRadius: '22px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '6px', width: '280px', position: 'relative' }}>
            <span style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '.12em', color: '#4F625E' }}>TANDA 1</span>
            <span className="disp" style={{ fontSize: '26px', color: '#0B4A45' }}>Pack 2 noches</span>
            <span className="disp" style={{ fontSize: '48px', color: '#1E7A47' }}>$50.000</span>
            <span style={{ fontSize: '12px', color: '#4F625E', marginBottom: '10px' }}>En la Municipalidad o venta online</span>
            <a className="btn btn-pet" href="#">Quiero mi entrada</a>
          </div>
        </div>
      </div>
    </section>
  )
}
