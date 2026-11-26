import { Link, useLocation } from 'react-router-dom'

const colStyle = { display: 'flex', flexDirection: 'column', gap: '10px' }
const titleStyle = { fontSize: '18px', color: '#A8D02F' }

// Footer
export default function Footer() {
  const { pathname } = useLocation()
  const enTermas = pathname === '/termas'

  return (
    <>
      <footer style={{ background: '#083A36', color: '#CFE0D9', padding: '64px 0 28px' }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div className="f-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="/assets/afc3f75ae1fae8b2f029824e7d7b53ab.png" alt="" style={{ width: '56px', height: '56px' }} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '10.5px', fontWeight: '600', letterSpacing: '.14em', textTransform: 'uppercase' }}>Municipalidad de</span>
                  <span className="disp" style={{ fontSize: '26px', color: '#FFFFFF' }}>Bernardo Larroudé</span>
                </span>
              </span>
              <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.6', maxWidth: '320px' }}>Tu Muni cerca. Norte de La Pampa, República Argentina.</p>
            </div>
            <div style={colStyle}>
              <h3 className="disp" style={titleStyle}>Municipio</h3>
              <a href="#">Intendencia</a>
              <a href="#">Concejo Deliberante</a>
              <a href="#">Transparencia</a>
              <Link to="/#noticias">Noticias</Link>
            </div>
            <div style={colStyle}>
              <h3 className="disp" style={titleStyle}>Trámites</h3>
              <Link to="/tramites/tasas-municipales">Tasas municipales</Link>
              <Link to="/tramites/licencia-de-conducir">Licencia de conducir</Link>
              <Link to="/tramites/guias-de-ganado">Guías de ganado</Link>
              <Link to="/tramites/juzgado-de-faltas">Juzgado de Faltas</Link>
            </div>
            <div style={colStyle}>
              <h3 className="disp" style={titleStyle}>Seguinos</h3>
              <a href="https://www.instagram.com/munib.larroude/">Instagram</a>
              <a href="#">Facebook</a>
              {enTermas ? <Link to="/">Municipalidad</Link> : <Link to="/termas">Termas Larroudé</Link>}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', fontSize: '12px', borderTop: '1px solid rgba(255,255,255,.12)', paddingTop: '20px' }}>
            <span>© 2026 Municipalidad de Bernardo Larroudé · La Pampa</span>
            <span>Propuesta de diseño · maqueta</span>
          </div>
        </div>
      </footer>
      <div aria-hidden="true" style={{ height: '6px', background: '#A8D02F' }} />
    </>
  )
}
