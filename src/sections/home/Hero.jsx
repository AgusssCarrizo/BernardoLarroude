import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

// Hero
export default function Hero() {
  const videoRef = useRef(null)
  const [paused, setPaused] = useState(false)

  // React no escribe el atributo "muted" en el DOM; lo forzamos para que el autoplay no sea bloqueado.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => setPaused(true))
  }, [])

  const toggleVideo = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPaused(false)
    } else {
      v.pause()
      setPaused(true)
    }
  }

  return (
    <section id="inicio" style={{ background: '#0B4A45', color: '#FFFFFF', position: 'relative', overflow: 'hidden', padding: '72px 0 140px' }}>
      <svg aria-hidden="true" viewBox="0 0 600 600" style={{ position: 'absolute', left: '-180px', bottom: '-260px', width: '620px', height: '620px', opacity: '.14' }}><circle cx="300" cy="300" r="260" fill="none" stroke="#A8D02F" strokeWidth="56" /></svg>
      <div className="wrap hero-grid" style={{ position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '26px', minWidth: '0' }}>
          <span style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '999px', background: 'rgba(255,255,255,.1)', fontSize: '13px', fontWeight: '600' }}><svg className="ico" style={{ width: '15px', height: '15px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>Tu Muni cerca</span>
          <h1 className="disp h1" style={{ fontSize: '96px', color: '#FFFFFF' }}>Naturaleza, historia y <span style={{ color: '#A8D02F' }}>aguas termales</span></h1>
          <p style={{ margin: '0', fontSize: '18px', lineHeight: '1.6', color: '#D6E6DF', maxWidth: '560px' }}>Bienvenidos al portal oficial de Bernardo Larroudé. Un lugar para bajar el ritmo, conectar con nuestras raíces y vivir el encanto pampeano.</p>
          <form className="search" role="search" style={{ display: 'flex', gap: '8px', alignItems: 'center', background: '#FFFFFF', borderRadius: '999px', padding: '6px 6px 6px 20px', maxWidth: '580px' }}>
            <svg className="ico" style={{ color: '#4F625E' }} viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            <label htmlFor="buscar" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Buscar en el sitio</label>
            <input id="buscar" type="search" placeholder="¿Qué necesitás hacer? Ej.: tasas, licencia…" style={{ flex: '1', minWidth: '0', border: '0', font: 'inherit', fontSize: '15px', color: '#10302C', minHeight: '44px', background: 'transparent' }} />
            <button className="btn btn-pet" type="submit" style={{ minHeight: '44px' }}>Buscar</button>
          </form>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <Link to="/tramites/tasas-municipales" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '13px', fontWeight: '600', padding: '8px 14px', borderRadius: '999px', border: '1px solid rgba(255,255,255,.3)' }}>Tasas municipales</Link>
            <Link to="/tramites/licencia-de-conducir" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '13px', fontWeight: '600', padding: '8px 14px', borderRadius: '999px', border: '1px solid rgba(255,255,255,.3)' }}>Licencia de conducir</Link>
            <Link to="/tramites/guias-de-ganado" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '13px', fontWeight: '600', padding: '8px 14px', borderRadius: '999px', border: '1px solid rgba(255,255,255,.3)' }}>Guías de ganado</Link>
            <Link to="/tramites/juzgado-de-faltas" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '13px', fontWeight: '600', padding: '8px 14px', borderRadius: '999px', border: '1px solid rgba(255,255,255,.3)' }}>Juzgado de Faltas</Link>
            <a href="#contacto" style={{ color: '#FFFFFF', textDecoration: 'none', fontSize: '13px', fontWeight: '600', padding: '8px 14px', borderRadius: '999px', border: '1px solid rgba(255,255,255,.3)' }}>Reclamos</a>
          </div>
        </div>
        <div className="hero-media" style={{ position: 'relative', justifySelf: 'center', width: '100%', maxWidth: '440px' }}>
          <div style={{ borderRadius: '32px', overflow: 'hidden', aspectRatio: '720 / 880', background: '#083A36', boxShadow: '0 30px 60px rgba(0,0,0,.28)' }}>
            <video ref={videoRef} src="/assets/5e34bdda7cf7b41d580bf22edae8df60.mp4" poster="/assets/a2c1ae3ce165f783c3d5cd618dca4739.jpg" autoPlay muted loop playsInline aria-label="Vista aérea de Bernardo Larroudé" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <button type="button" onClick={toggleVideo} aria-label={paused ? 'Reproducir video' : 'Pausar video'} style={{ position: 'absolute', top: '16px', right: '16px', width: '44px', height: '44px', borderRadius: '999px', border: '0', background: 'rgba(8,58,54,.72)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            {paused ? (
              <svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z" fill="currentColor" /></svg>
            ) : (
              <svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg>
            )}
          </button>{' '}
          <a href="#agenda" style={{ position: 'absolute', left: '-36px', bottom: '32px', display: 'flex', alignItems: 'center', gap: '12px', background: '#FFFFFF', color: '#10302C', textDecoration: 'none', borderRadius: '18px', padding: '12px 18px 12px 12px', boxShadow: '0 14px 30px rgba(0,0,0,.2)' }}>
            <span style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#EEF5D6', color: '#1E7A47', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg></span>
            <span style={{ display: 'flex', flexDirection: 'column' }}><span className="disp" style={{ fontSize: '22px', color: '#0B4A45' }}>8 y 9 de enero</span><span style={{ fontSize: '12px', color: '#4F625E' }}>Fiesta Provincial Termas Larroudé</span></span>
          </a>
        </div>
      </div>
    </section>
  )
}
