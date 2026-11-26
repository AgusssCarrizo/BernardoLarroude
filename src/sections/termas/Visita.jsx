import { useState } from 'react'

const WHATSAPP = '542302211567'

const TIPOS = [
  { id: 'dia', label: 'Visita por el día', sub: 'Piletas y parque' },
  { id: 'cabana', label: 'Cabaña', sub: 'Una o más noches' },
  { id: 'spa', label: 'Tratamientos de spa', sub: 'Masajes y terapias' },
]

const personasTxt = (n) => n + (n === 1 ? ' persona' : ' personas')

// Planificá tu visita
export default function Visita() {
  const [tipo, setTipo] = useState('dia')
  const [personas, setPersonas] = useState(2)

  const sel = TIPOS.find((t) => t.id === tipo) ?? TIPOS[0]
  const ctaText = `Consultar: ${sel.label} · ${personasTxt(personas)}`
  const msg = `Hola, quiero consultar por Termas Larroudé: ${sel.label.toLowerCase()} para ${personasTxt(personas)}.`
  const waLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

  const menos = () => setPersonas((n) => Math.max(1, n - 1))
  const mas = () => setPersonas((n) => Math.min(20, n + 1))

  return (
    <section id="visita" style={{ padding: '88px 0' }}>
      <div className="wrap split" style={{ gap: '32px', alignItems: 'start' }}>
        <div style={{ background: '#FFFFFF', borderRadius: '28px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '22px', border: '1px solid #E2E8DA' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><p className="eyebrow">Planificá tu visita</p><h2 className="disp" style={{ fontSize: '48px', color: '#0B4A45' }}>¿Qué buscás?</h2><p style={{ margin: '0', fontSize: '15px', color: '#4F625E' }}>Contanos el tipo de visita y cuántas personas van, y te ayudamos por WhatsApp.</p></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px' }} role="radiogroup" aria-label="Tipo de visita">
            {TIPOS.map((t) => {
              const checked = t.id === tipo
              return (
                <button key={t.id} type="button" role="radio" aria-checked={checked} onClick={() => setTipo(t.id)} style={{ minHeight: '92px', padding: '14px', borderRadius: '16px', border: checked ? '2px solid #0B4A45' : '2px solid #E2E8DA', background: checked ? '#0B4A45' : '#F4F6EC', color: checked ? '#FFFFFF' : '#0B4A45', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end', gap: '4px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}>
                  <span className="disp" style={{ fontSize: '20px', lineHeight: '1' }}>{t.label}</span>
                  <span style={{ fontSize: '12px', color: checked ? '#CFE0D9' : '#4F625E' }}>{t.sub}</span>
                </button>
              )
            })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>Personas</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
              <button type="button" onClick={menos} aria-label="Quitar una persona" style={{ width: '44px', height: '44px', borderRadius: '999px', border: '1px solid #C9D6C2', background: '#FFFFFF', color: '#0B4A45', fontSize: '22px', cursor: 'pointer' }}>−</button>
              <span className="disp" aria-live="polite" style={{ fontSize: '32px', minWidth: '32px', textAlign: 'center', color: '#0B4A45' }}>{personas}</span>
              <button type="button" onClick={mas} aria-label="Agregar una persona" style={{ width: '44px', height: '44px', borderRadius: '999px', border: '1px solid #C9D6C2', background: '#FFFFFF', color: '#0B4A45', fontSize: '22px', cursor: 'pointer' }}>+</button>
            </span>
          </div>
          <a className="btn btn-lima" href={waLink} style={{ width: '100%', whiteSpace: 'normal', textAlign: 'center', padding: '12px 20px' }}><svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z" /></svg>{ctaText}</a>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: '#FFFFFF', borderRadius: '28px', padding: '28px 32px', border: '1px solid #E2E8DA', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 className="disp" style={{ fontSize: '30px', color: '#0B4A45' }}>Horarios y tarifas</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '12px 0', borderBottom: '1px solid #E2E8DA', fontSize: '15px' }}><span>Piletas · temporada de verano</span><b>[HORARIO]</b></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '12px 0', borderBottom: '1px solid #E2E8DA', fontSize: '15px' }}><span>Entrada general</span><b>[PRECIO]</b></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '12px 0', borderBottom: '1px solid #E2E8DA', fontSize: '15px' }}><span>Menores y jubilados</span><b>[PRECIO]</b></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '12px 0', fontSize: '15px' }}><span>Cabaña por noche</span><b>[PRECIO]</b></div>
          </div>
          <div style={{ background: '#EEF5D6', borderRadius: '28px', padding: '24px 28px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <span style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#0B4A45', color: '#A8D02F', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg></span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}><b style={{ fontSize: '16px', color: '#0B4A45' }}>Cómo llegar</b><span style={{ fontSize: '14px', color: '#33504A' }}>Parque Termal «Francisco Spinelli», Bernardo Larroudé, La Pampa. [INDICACIONES / RUTA]</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}
