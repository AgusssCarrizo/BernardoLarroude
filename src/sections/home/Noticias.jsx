// Noticias
export default function Noticias() {
  return (
    <section id="noticias" style={{ padding: '72px 0', background: '#FFFFFF' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><p className="eyebrow">Novedades</p><h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Lo que pasa en Larroudé</h2></div>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: '700', textDecoration: 'none' }}>Todas las noticias<svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
        </div>
        <div className="news-grid">
          <a className="card feat" href="#" style={{ overflow: 'hidden', background: '#F4F6EC', border: '0', minHeight: '460px' }}>
            <img src="/assets/deafa19d6dfd9bedcd2d7bfb6c611cd4.jpg" alt="Dos vecinas recorren la exposición de Fiat 600 en el Parque Termal" style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '280px' }} />
            <span style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <span className="pill" style={{ background: '#A8D02F', color: '#0B4A45', alignSelf: 'flex-start' }}>Turismo</span>
              <span className="disp" style={{ fontSize: '34px', color: '#0B4A45', lineHeight: '1' }}>¡Los Fiat 600 ya están en Bernardo Larroudé!</span>
              <span style={{ fontSize: '15px', lineHeight: '1.6', color: '#4F625E' }}>Una tarde para disfrutar en familia en el Parque Termal, recorriendo la exposición de los entrañables Fititos que siguen despertando pasiones.</span>
              <span style={{ marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#4F625E' }}><svg className="ico" style={{ width: '16px', height: '16px' }} viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>23 de noviembre, 2026</span>
            </span>
          </a>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a className="card" href="#" style={{ display: 'flex', gap: '16px', padding: '12px', alignItems: 'center' }}>
              <img src="/assets/6ab0f9e9aa409a106bfe619d5c0aec03.jpg" alt="Mesa con ropa de la entrega del Roperito" style={{ width: '96px', height: '96px', borderRadius: '14px', objectFit: 'cover', flex: 'none' }} />
              <span style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}><span style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '12px', color: '#4F625E' }}><span className="pill" style={{ background: '#EEF5D6', color: '#2F5A0E' }}>Comunidad</span>17 nov</span><span className="disp" style={{ fontSize: '22px', color: '#0B4A45', lineHeight: '1.05' }}>El Roperito viaja a Sarah: entrega gratuita de ropa</span></span>
            </a>
            <a className="card" href="#" style={{ display: 'flex', gap: '16px', padding: '12px', alignItems: 'center' }}>
              <img src="/assets/407ee169514c1b2b29bff024e9dca326.jpg" alt="Pollitos ponedores" style={{ width: '96px', height: '96px', borderRadius: '14px', objectFit: 'cover', flex: 'none' }} />
              <span style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}><span style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '12px', color: '#4F625E' }}><span className="pill" style={{ background: '#E1F1F4', color: '#155E6B' }}>Acción social</span>10 nov</span><span className="disp" style={{ fontSize: '22px', color: '#0B4A45', lineHeight: '1.05' }}>Inscripción para la entrega de ponedoras</span></span>
            </a>
            <a className="card" href="#" style={{ display: 'flex', gap: '16px', padding: '12px', alignItems: 'center' }}>
              <img src="/assets/00280d40ced90461e99fe06604bfbdaf.jpg" alt="Placa de la muestra De Lunares y Flores" style={{ width: '96px', height: '96px', borderRadius: '14px', objectFit: 'cover', objectPosition: 'top', flex: 'none' }} />
              <span style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}><span style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '12px', color: '#4F625E' }}><span className="pill" style={{ background: '#F3E8F7', color: '#5B2378' }}>Cultura</span>6 nov</span><span className="disp" style={{ fontSize: '22px', color: '#0B4A45', lineHeight: '1.05' }}>Primera muestra «De Lunares y Flores» en el Centro de Jubilados</span></span>
            </a>
            <a className="card" href="#" style={{ display: 'flex', gap: '16px', padding: '12px', alignItems: 'center' }}>
              <img src="/assets/048f59e48f4b235ab91764b71fb8b825.jpg" alt="Chicos de la Escuela Municipal de Básquet en el Decanito" style={{ width: '96px', height: '96px', borderRadius: '14px', objectFit: 'cover', flex: 'none' }} />
              <span style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}><span style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '12px', color: '#4F625E' }}><span className="pill" style={{ background: '#FFF1D6', color: '#7A4B00' }}>Deportes</span>19 oct</span><span className="disp" style={{ fontSize: '22px', color: '#0B4A45', lineHeight: '1.05' }}>La Escuela Municipal de Básquet sumó experiencia en el Decanito</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
