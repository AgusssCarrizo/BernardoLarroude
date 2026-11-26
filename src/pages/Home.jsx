import useDocumentTitle from '../hooks/useDocumentTitle'
import Hero from '../sections/home/Hero'
import Avisos from '../sections/home/Avisos'
import Tramites from '../sections/home/Tramites'
import Noticias from '../sections/home/Noticias'
import Agenda from '../sections/home/Agenda'
import TermasPromo from '../sections/home/TermasPromo'
import Instagram from '../sections/home/Instagram'
import Conoce from '../sections/home/Conoce'
import Contacto from '../sections/home/Contacto'

export default function Home() {
  useDocumentTitle('Inicio · Municipalidad de Bernardo Larroudé')

  return (
    <>
      <Hero />
      <Avisos />
      <Tramites />
      <Noticias />
      <Agenda />
      <TermasPromo />
      <Instagram />
      <Conoce />
      <Contacto />
    </>
  )
}
