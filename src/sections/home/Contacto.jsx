// Contacto
export default function Contacto() {
  return (
    <section id="contacto" style={{ padding: '80px 0', background: '#FFFFFF' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><p className="eyebrow">Contacto</p><h2 className="disp h2" style={{ fontSize: '56px', color: '#0B4A45' }}>Líneas de comunicación</h2></div>
        <div className="g4">
          <a href="https://wa.me/542302211567" style={{ background: '#1E7A47', color: '#FFFFFF', borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '10px', textDecoration: 'none' }}>
            <svg className="ico" style={{ width: '28px', height: '28px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z" /><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1 1.5.7" /></svg>
            <span className="disp" style={{ fontSize: '22px', marginTop: '6px' }}>WhatsApp municipal</span>
            <span className="disp" style={{ fontSize: '38px', color: '#FFFFFF' }}>2302-211567</span>
            <span style={{ fontSize: '13px', color: '#D9EEDF' }}>Únicamente mensajes. No se reciben llamadas.</span>
          </a>
          <a href="tel:+542302544039" style={{ background: '#F4F6EC', color: '#10302C', borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '10px', textDecoration: 'none' }}>
            <svg className="ico" style={{ width: '28px', height: '28px', color: '#1E7A47' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
            <span className="disp" style={{ fontSize: '22px', marginTop: '6px', color: '#0B4A45' }}>Atención telefónica</span>
            <span className="disp" style={{ fontSize: '38px', color: '#0B4A45' }}>2302-544039</span>
            <span style={{ fontSize: '13px', color: '#4F625E' }}>Únicamente llamadas.</span>
          </a>
          <div style={{ background: '#F4F6EC', borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span className="disp" style={{ fontSize: '22px', color: '#0B4A45' }}>Emergencias</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
              <a href="tel:100" style={{ background: '#FFFFFF', borderRadius: '14px', padding: '12px 6px', textAlign: 'center', textDecoration: 'none', color: '#0B4A45' }}><span className="disp" style={{ fontSize: '30px', display: 'block' }}>100</span><span style={{ fontSize: '11px', color: '#4F625E' }}>Bomberos</span></a>
              <a href="tel:101" style={{ background: '#FFFFFF', borderRadius: '14px', padding: '12px 6px', textAlign: 'center', textDecoration: 'none', color: '#0B4A45' }}><span className="disp" style={{ fontSize: '30px', display: 'block' }}>101</span><span style={{ fontSize: '11px', color: '#4F625E' }}>Policía</span></a>
              <a href="tel:107" style={{ background: '#FFFFFF', borderRadius: '14px', padding: '12px 6px', textAlign: 'center', textDecoration: 'none', color: '#0B4A45' }}><span className="disp" style={{ fontSize: '30px', display: 'block' }}>107</span><span style={{ fontSize: '11px', color: '#4F625E' }}>Salud</span></a>
            </div>
            <span style={{ fontSize: '13px', color: '#4F625E' }}>Hospital / centro de salud: [TELÉFONO]</span>
          </div>
          <a href="tel:144" style={{ background: '#3E1A5B', color: '#FFFFFF', borderRadius: '24px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '10px', textDecoration: 'none' }}>
            <svg className="ico" style={{ width: '28px', height: '28px', color: '#E7B8F5' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
            <span className="disp" style={{ fontSize: '22px', marginTop: '6px' }}>No estás sola</span>
            <span style={{ fontSize: '14px', lineHeight: '1.5', color: '#E9DDF0' }}>Si estás atravesando una situación de violencia, hablar con alguien de confianza puede ser un primer paso.</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#FFFFFF' }}>Línea 144 · gratuita, las 24 h</span>
          </a>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 32px', fontSize: '14px', color: '#4F625E', padding: '18px 22px', borderRadius: '16px', border: '1px dashed #C9D6C2' }}>
          <span style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}><svg className="ico" style={{ width: '18px', height: '18px', color: '#1E7A47' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>Municipalidad: [DIRECCIÓN], Bernardo Larroudé</span>
          <span style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}><svg className="ico" style={{ width: '18px', height: '18px', color: '#1E7A47' }} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>Atención al público: lunes a viernes, [HORARIO]</span>
          <span style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}><svg className="ico" style={{ width: '18px', height: '18px', color: '#1E7A47' }} viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>[CORREO OFICIAL]</span>
        </div>
      </div>
    </section>
  )
}
