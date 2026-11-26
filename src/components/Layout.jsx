import { Outlet } from 'react-router-dom'
import TopBar from './TopBar'
import Header from './Header'
import Footer from './Footer'
import ScrollManager from './ScrollManager'

// Estructura común a todas las páginas: barra superior, navegación, contenido y footer.
export default function Layout() {
  return (
    <div style={{ minWidth: '0', background: '#F4F6EC' }}>
      <ScrollManager />
      <TopBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
