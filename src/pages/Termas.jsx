import useDocumentTitle from '../hooks/useDocumentTitle'
import SubNav from '../sections/termas/SubNav'
import Hero from '../sections/termas/Hero'
import Servicios from '../sections/termas/Servicios'
import Aguas from '../sections/termas/Aguas'
import Piletas from '../sections/termas/Piletas'
import Spa from '../sections/termas/Spa'
import Estadia from '../sections/termas/Estadia'
import Fiesta from '../sections/termas/Fiesta'
import Visita from '../sections/termas/Visita'

export default function Termas() {
  useDocumentTitle('Termas Larroudé · Parque Termal')

  return (
    <>
      <SubNav />
      <Hero />
      <Servicios />
      <Aguas />
      <Piletas />
      <Spa />
      <Estadia />
      <Fiesta />
      <Visita />
    </>
  )
}
