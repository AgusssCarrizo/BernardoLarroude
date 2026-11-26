// Instagram
export default function Instagram() {
  return (
    <section style={{ padding: '80px 0', background: '#FFFFFF' }}>
      <div className="wrap ig-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <p className="eyebrow">Comunidad</p>
          <h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Larroudé se vive en Instagram</h2>
          <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.6', color: '#4F625E' }}>Avisos, deporte, cultura y la vida del pueblo, todos los días. Seguinos y enterate antes que nadie.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <img src="/assets/afc3f75ae1fae8b2f029824e7d7b53ab.png" alt="" style={{ width: '56px', height: '56px' }} />
            <span style={{ display: 'flex', flexDirection: 'column' }}><b style={{ fontSize: '16px' }}>@munib.larroude</b><span style={{ fontSize: '13px', color: '#4F625E' }}>Municipalidad de Bernardo Larroudé</span></span>
          </div>
          <a className="btn btn-pet" href="https://www.instagram.com/munib.larroude/" style={{ alignSelf: 'flex-start' }}>Seguir en Instagram<svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
        </div>
        <div className="ig-grid">
          <a href="https://www.instagram.com/munib.larroude/" style={{ display: 'block', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden' }}><img src="/assets/048f59e48f4b235ab91764b71fb8b825.jpg" alt="Escuela Municipal de Básquet" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></a>
          <a href="https://www.instagram.com/munib.larroude/" style={{ display: 'block', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden' }}><img src="/assets/5cf72724cb8fc10580e46900a97fa0e7.jpg" alt="Placa del partido de vóley Larroudé contra Ferro de Alvear" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /></a>
          <a href="https://www.instagram.com/munib.larroude/" style={{ display: 'block', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden' }}><img src="/assets/deafa19d6dfd9bedcd2d7bfb6c611cd4.jpg" alt="Exposición de Fiat 600 en el Parque Termal" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></a>
          <a href="https://www.instagram.com/munib.larroude/" style={{ display: 'block', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden' }}><img src="/assets/bb8315f0f967763bc582ef24d34ec244.jpg" alt="Placa Entre todos, colaboremos" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /></a>
          <a href="https://www.instagram.com/munib.larroude/" style={{ display: 'block', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden' }}><img src="/assets/d9643529d9cbfa8475144fb878ad0d84.jpg" alt="Placa del Juzgado de Faltas" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /></a>
          <a href="https://www.instagram.com/munib.larroude/" style={{ display: 'block', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden' }}><img src="/assets/6fb578f97064d0fc04bea959e1f7dcfd.jpg" alt="Placa para productores agropecuarios" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} /></a>
        </div>
      </div>
    </section>
  )
}
