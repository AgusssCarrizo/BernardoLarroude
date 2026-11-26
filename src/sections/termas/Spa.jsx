import './Spa.css'

const ICONS = {
  hidro: (
    <>
      <path d="M2 16c2 0 2-1.5 4-1.5S8 16 10 16s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
      <path d="M2 20c2 0 2-1.5 4-1.5S8 20 10 20s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
      <circle cx="9" cy="8" r="2" />
      <circle cx="15" cy="5" r="1.5" />
      <circle cx="15.5" cy="10.5" r="1" />
    </>
  ),
  piedras: (
    <>
      <ellipse cx="12" cy="18" rx="8" ry="3" />
      <ellipse cx="12" cy="11.5" rx="6" ry="2.5" />
      <ellipse cx="12" cy="6" rx="4" ry="2" />
    </>
  ),
  hoja: (
    <>
      <path d="M11 20A7 7 0 0 1 4 13c0-6 5-9 16-9 0 11-3 16-9 16z" />
      <path d="M4 20c3-4 6-7 10-9" />
    </>
  ),
  energia: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
    </>
  ),
  vapor: (
    <>
      <path d="M8 4c-1 1.5 1 2.5 0 4M12 4c-1 1.5 1 2.5 0 4M16 4c-1 1.5 1 2.5 0 4" />
      <path d="M4 12h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
    </>
  ),
}

const TRATAMIENTOS = [
  { id: 'hidromasajes', icon: 'hidro', titulo: 'Hidromasajes', texto: 'Sesiones individuales y dobles en gabinetes privados.', tag: 'Recomendado', destacado: true },
  { id: 'masajes', icon: 'piedras', titulo: 'Masajes', texto: 'Relajantes, localizados, deportivos, con piedras calientes y drenaje linfático.', tag: 'Relajación' },
  { id: 'fango', icon: 'hoja', titulo: 'Fango y algas', texto: 'Fangoterapia, terapia con algas y estética facial y corporal.', tag: 'Estética' },
  { id: 'reiki', icon: 'energia', titulo: 'Reiki y reflexología', texto: 'Técnicas de bienestar y relajación profunda.', tag: 'Bienestar' },
  { id: 'sauna', icon: 'vapor', titulo: 'Sauna y relax', texto: 'Sauna y sala de relax para cerrar la jornada.', tag: 'Detox' },
]

// Spa y terapias
export default function Spa() {
  return (
    <section id="spa" style={{ padding: '88px 0' }}>
      <div className="wrap spa-grid">
        <div className="spa-intro">
          <p className="eyebrow">Spa y terapias</p>
          <h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Cuerpo y mente en equilibrio</h2>
          <p className="spa-lead">Después de las aguas termales, completá la jornada con tratamientos pensados para aflojar el cuerpo y despejar la mente.</p>
          <div className="spa-media">
            <img src="/assets/0456a72b212b92b1d285cd83f7ce1e75.jpg" alt="Camilla de masajes del spa" />
            <span className="spa-badge">
              <span className="spa-badge-ico" aria-hidden="true">
                <svg className="ico" style={{ width: '14px', height: '14px', strokeWidth: 3 }} viewBox="0 0 24 24"><path d="m5 12 5 5L20 7" /></svg>
              </span>
              Incluye bata, toalla y pantuflas
            </span>
          </div>
        </div>

        <ul className="spa-list" aria-label="Tratamientos del spa">
          {TRATAMIENTOS.map((t) => (
            <li key={t.id} className={t.destacado ? 'spa-item spa-item--featured' : 'spa-item'}>
              <span className="spa-ico" aria-hidden="true">
                <svg className="ico" viewBox="0 0 24 24">{ICONS[t.icon]}</svg>
              </span>
              <div className="spa-text">
                <h3>{t.titulo}</h3>
                <p>{t.texto}</p>
              </div>
              <span className="pill spa-tag">{t.tag}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
