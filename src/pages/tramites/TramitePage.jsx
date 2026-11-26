import { useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import { TELEFONO, TRAMITES, getTramite, waLink } from '../../data/tramites'
import useDocumentTitle from '../../hooks/useDocumentTitle'
import './tramites.css'

const Ico = ({ children, style }) => (
  <svg className="ico" style={style} viewBox="0 0 24 24" aria-hidden="true">{children}</svg>
)
const WaIcon = () => <Ico style={{ width: '18px', height: '18px' }}><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z" /></Ico>

// /tramites/:slug — ficha de un trámite
export default function TramitePage() {
  const { slug } = useParams()
  const tramite = getTramite(slug)
  if (!tramite) return <Navigate to="/tramites" replace />
  // key: reinicia el estado (pestaña elegida) al pasar de un trámite a otro
  return <Ficha key={slug} tramite={tramite} />
}

function Ficha({ tramite }) {
  const { titulo, resumen, oficina, detalle } = tramite
  useDocumentTitle(`${titulo} · Trámites · Municipalidad de Bernardo Larroudé`)

  const tipos = detalle?.tipos ?? []
  const [tipoId, setTipoId] = useState(tipos[0]?.id)
  const tipo = tipos.find((t) => t.id === tipoId)

  const conTurno = Boolean(detalle)
  const mensaje = tipo
    ? `Hola, quiero pedir un turno para ${titulo.toLowerCase()} (${tipo.label.toLowerCase()}).`
    : `Hola, quiero consultar por el trámite "${titulo}".`
  const ctaLabel = conTurno ? 'Pedir turno por WhatsApp' : 'Consultar por WhatsApp'

  const otros = TRAMITES.filter((t) => t.slug !== tramite.slug).slice(0, 4)

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Inicio', to: '/' }, { label: 'Trámites', to: '/tramites' }, { label: titulo }]}
        eyebrow={oficina}
        title={titulo}
        lead={detalle?.intro ?? resumen}
      >
        {detalle?.datos && (
          <div className="tr-datos">
            {detalle.datos.map((d) => (
              <div key={d.label} className="tr-dato"><small>{d.label}</small><span>{d.valor}</span></div>
            ))}
          </div>
        )}
        <div className="tr-actions">
          <a className="btn btn-lima" href={waLink(mensaje)}><WaIcon />{ctaLabel}</a>
        </div>
      </PageHeader>

      <section className="tr-body">
        <div className="wrap tr-layout">
          <div className="tr-main">
            {detalle ? (
              <>
                {tipos.length > 0 && (
                  <div className="tr-block">
                    <h2 className="disp">¿Cuál es tu caso?</h2>
                    <Tabs tipos={tipos} value={tipoId} onChange={setTipoId} />
                    <div id={`panel-${tipo.id}`} role="tabpanel" aria-labelledby={`tab-${tipo.id}`} className="tr-panel">
                      <div className="tr-card">
                        <h3>Qué tenés que llevar</h3>
                        <ul className="tr-check">
                          {tipo.requisitos.map((r) => (
                            <li key={r}>
                              <span className="tr-check-ico"><Ico style={{ width: '13px', height: '13px', strokeWidth: 3 }}><path d="m5 12 5 5L20 7" /></Ico></span>
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="tr-card">
                        <h3>Paso a paso</h3>
                        <ol className="tr-steps">
                          {tipo.pasos.map((p) => <li key={p}>{p}</li>)}
                        </ol>
                      </div>
                    </div>
                  </div>
                )}

                {detalle.faq?.length > 0 && (
                  <div className="tr-block">
                    <h2 className="disp">Preguntas frecuentes</h2>
                    <div className="tr-faq">
                      {detalle.faq.map((f) => (
                        <details key={f.p}>
                          <summary>{f.p}</summary>
                          <p>{f.r}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="tr-card">
                <h2 className="disp" style={{ fontSize: '30px', color: '#0B4A45' }}>Estamos completando esta información</h2>
                <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.6', color: '#4F625E' }}>
                  Pronto vas a encontrar acá los requisitos y el paso a paso de este trámite. Mientras tanto, escribinos por WhatsApp y te decimos qué necesitás.
                </p>
                <a className="btn btn-pet" href={waLink(mensaje)} style={{ alignSelf: 'flex-start' }}><WaIcon />Consultar por WhatsApp</a>
              </div>
            )}
          </div>

          <aside className="tr-aside">
            <div className="tr-side-card">
              <h2 className="disp">Dónde y cuándo</h2>
              <div className="tr-side-row">
                <Ico><path d="M3 20h18M5 20V9l7-5 7 5v11M10 20v-5h4v5" /></Ico>
                <span><b>{oficina}</b>{detalle?.lugar?.direccion ?? 'Municipalidad de Bernardo Larroudé'}</span>
              </div>
              {detalle?.lugar?.horario && (
                <div className="tr-side-row">
                  <Ico><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Ico>
                  <span><b>Horario</b>{detalle.lugar.horario}</span>
                </div>
              )}
              <div className="tr-side-row">
                <Ico><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></Ico>
                <span><b>Teléfono</b><a href={`tel:${TELEFONO}`}>2302-544039</a></span>
              </div>
              <a className="btn btn-lima" href={waLink(mensaje)} style={{ whiteSpace: 'normal', textAlign: 'center' }}><WaIcon />{ctaLabel}</a>
            </div>

            <div className="tr-side-card tr-related">
              <h2 className="disp">Otros trámites</h2>
              {otros.map((t) => (
                <Link key={t.slug} to={`/tramites/${t.slug}`}>
                  {t.titulo}
                  <Ico style={{ width: '16px', height: '16px' }}><path d="M5 12h14M13 6l6 6-6 6" /></Ico>
                </Link>
              ))}
              <Link to="/tramites">Ver todos <Ico style={{ width: '16px', height: '16px' }}><path d="M5 12h14M13 6l6 6-6 6" /></Ico></Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

// Pestañas accesibles (flechas izquierda/derecha para moverse)
function Tabs({ tipos, value, onChange }) {
  const refs = useRef([])
  const onKeyDown = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tipos.length) % tipos.length
    onChange(tipos[next].id)
    refs.current[next]?.focus()
  }
  return (
    <div className="tr-tabs" role="tablist" aria-label="Tipo de trámite">
      {tipos.map((t, i) => {
        const selected = t.id === value
        return (
          <button
            key={t.id}
            ref={(el) => (refs.current[i] = el)}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            className="tr-tab"
            aria-selected={selected}
            aria-controls={`panel-${t.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}
