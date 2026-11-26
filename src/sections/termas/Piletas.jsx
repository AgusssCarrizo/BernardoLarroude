// Piletas
export default function Piletas() {
  return (
    <section id="piletas" style={{ padding: '80px 0', background: '#FFFFFF' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><p className="eyebrow">Piletas</p><h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Todo el año, a tu ritmo</h2></div>
        <div className="g2" style={{ gap: '24px' }}>
          <div style={{ borderRadius: '24px', overflow: 'hidden', background: '#F4F6EC' }}>
            <img src="/assets/5c589799fb35e19437e8a19074aa1f87.jpg" alt="Vista aérea del Parque Termal con sus piletas" style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }} />
            <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '6px' }}><h3 className="disp" style={{ fontSize: '28px', color: '#0B4A45' }}>Pileta cubierta climatizada</h3><p style={{ margin: '0', fontSize: '14px', color: '#4F625E' }}>Disfrutá con cualquier clima, con agua termal cálida y ambiente protegido.</p></div>
          </div>
          <div style={{ borderRadius: '24px', overflow: 'hidden', background: '#F4F6EC' }}>
            <img src="/assets/c0b3bcff4c9e0019714aef0f67f19e5d.jpg" alt="Piletas al aire libre rodeadas de árboles" style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }} />
            <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: '6px' }}><h3 className="disp" style={{ fontSize: '28px', color: '#0B4A45' }}>Piletas al aire libre</h3><p style={{ margin: '0', fontSize: '14px', color: '#4F625E' }}>Agua fría y termal según el sector del predio, rodeadas de parque arbolado.</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
