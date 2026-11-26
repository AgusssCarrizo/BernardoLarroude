// Estadía
export default function Estadia() {
  return (
    <section id="estadia" style={{ padding: '80px 0', background: '#083A36', color: '#FFFFFF' }}>
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><p className="eyebrow" style={{ color: '#A8D02F' }}>Alojamiento, parque y gastronomía</p><h2 className="disp h2" style={{ fontSize: '56px', color: '#FFFFFF' }}>Quedate el tiempo que quieras</h2></div>
        <div className="g3" style={{ gap: '20px' }}>
          <div style={{ background: '#0B4A45', borderRadius: '24px', overflow: 'hidden' }}><img src="/assets/1f60722ad939c7d84f9c656f4d5d44fa.jpg" alt="Cabañas entre los árboles" style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} /><div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '6px' }}><h3 className="disp" style={{ fontSize: '26px' }}>Cabañas y camping</h3><p style={{ margin: '0', fontSize: '14px', color: '#CFE0D9' }}>Cabañas para distintas capacidades, con estacionamiento cubierto, y zona de camping en el predio.</p></div></div>
          <div style={{ background: '#0B4A45', borderRadius: '24px', overflow: 'hidden' }}><img src="/assets/0fa81d8c52d215e1a4ab1e7d14141c4b.jpg" alt="Parque arbolado con mesas y juegos" style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} /><div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '6px' }}><h3 className="disp" style={{ fontSize: '26px' }}>Parque arbolado</h3><p style={{ margin: '0', fontSize: '14px', color: '#CFE0D9' }}>Parrillas y asadores, juegos infantiles y espacios deportivos.</p></div></div>
          <div style={{ background: '#0B4A45', borderRadius: '24px', overflow: 'hidden' }}><img src="/assets/b8d4d25926f96371baf121ee58a39ac3.jpg" alt="Café con medialunas" style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} /><div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: '6px' }}><h3 className="disp" style={{ fontSize: '26px' }}>Gastronomía</h3><p style={{ margin: '0', fontSize: '14px', color: '#CFE0D9' }}>Restaurante y opciones de desayuno o merienda en el predio y el spa.</p></div></div>
        </div>
      </div>
    </section>
  )
}
