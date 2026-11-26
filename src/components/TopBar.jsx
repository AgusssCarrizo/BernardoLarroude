// Barra superior
export default function TopBar() {
  return (
    <div className="hide-sm" style={{ background: '#083A36', color: '#CFE0D9', fontSize: '13px' }}>
      <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', minHeight: '40px', flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}><svg className="ico" style={{ width: '16px', height: '16px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>Bernardo Larroudé · Norte de La Pampa</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '20px' }}>
          <a href="https://wa.me/542302211567" style={{ color: '#CFE0D9', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><svg className="ico" style={{ width: '16px', height: '16px', color: '#A8D02F' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z" /></svg>WhatsApp municipal 2302-211567 <span className="hide-sm" style={{ opacity: '.75' }}>(solo mensajes)</span></a>
          <a href="https://www.instagram.com/munib.larroude/" aria-label="Instagram de la Municipalidad" style={{ color: '#CFE0D9', display: 'inline-flex' }}><svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg></a>
        </span>
      </div>
    </div>
  )
}
