import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Termas from './pages/Termas'
import TramitesPage from './pages/tramites/TramitesPage'
import TramitePage from './pages/tramites/TramitePage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="termas" element={<Termas />} />
        <Route path="tramites" element={<TramitesPage />} />
        <Route path="tramites/:slug" element={<TramitePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
