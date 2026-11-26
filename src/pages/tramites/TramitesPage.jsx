import { useSearchParams } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import TramiteCard, { RECLAMOS } from '../../components/TramiteCard'
import { buscarTramites, waLink } from '../../data/tramites'
import useDocumentTitle from '../../hooks/useDocumentTitle'
import './tramites.css'

const WaIcon = () => (
  <svg className="ico" style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z" /></svg>
)

// /tramites — todos los trámites, con buscador (el texto queda en la URL: /tramites?q=licencia)
export default function TramitesPage() {
  useDocumentTitle('Trámites y gestiones · Municipalidad de Bernardo Larroudé')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const resultados = buscarTramites(q)

  const onChange = (e) => {
    const value = e.target.value
    setParams(value ? { q: value } : {}, { replace: true })
  }

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Inicio', to: '/' }, { label: 'Trámites' }]}
        eyebrow="Servicios al vecino"
        title="Trámites y gestiones"
        lead="Encontrá qué necesitás, dónde hacerlo y qué tenés que llevar."
      >
        <form className="search" role="search" onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', gap: '8px', alignItems: 'center', background: '#FFFFFF', borderRadius: '999px', padding: '6px 6px 6px 20px', maxWidth: '580px', marginTop: '8px' }}>
          <svg className="ico" style={{ color: '#4F625E' }} viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
          <label htmlFor="buscar-tramite" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Buscar trámite</label>
          <input id="buscar-tramite" type="search" value={q} onChange={onChange} placeholder="Ej.: licencia, tasas, multa…" style={{ flex: '1', minWidth: '0', border: '0', font: 'inherit', fontSize: '15px', color: '#10302C', minHeight: '44px', background: 'transparent' }} />
        </form>
      </PageHeader>

      <section className="tr-body">
        <div className="wrap">
          {resultados.length > 0 ? (
            <>
              <p className="tr-count" aria-live="polite">
                {q ? `${resultados.length} ${resultados.length === 1 ? 'resultado' : 'resultados'} para “${q}”` : `${resultados.length} trámites disponibles`}
              </p>
              <div className="g4">
                {resultados.map((t) => (
                  <TramiteCard key={t.slug} to={`/tramites/${t.slug}`} icon={t.icon} titulo={t.titulo} resumen={t.resumen} />
                ))}
                {!q && <TramiteCard {...RECLAMOS} destacada />}
              </div>
            </>
          ) : (
            <div className="tr-empty" aria-live="polite">
              <h2 className="disp" style={{ fontSize: '30px', color: '#0B4A45' }}>No encontramos “{q}”</h2>
              <p style={{ margin: '0', color: '#4F625E' }}>Probá con otra palabra o escribinos y te orientamos.</p>
              <a className="btn btn-lima" href={waLink(`Hola, quiero consultar por un trámite: ${q}`)}><WaIcon />Consultar por WhatsApp</a>
            </div>
          )}

          <div className="tr-help">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h2 className="disp" style={{ fontSize: '30px', color: '#0B4A45' }}>¿No encontrás tu trámite?</h2>
              <p style={{ margin: '0', fontSize: '15px', color: '#33504A' }}>Escribinos al WhatsApp municipal (solo mensajes) y te decimos dónde hacerlo.</p>
            </div>
            <a className="btn btn-pet" href={waLink('Hola, quiero hacer una consulta sobre un trámite.')}><WaIcon />2302-211567</a>
          </div>
        </div>
      </section>
    </>
  )
}
