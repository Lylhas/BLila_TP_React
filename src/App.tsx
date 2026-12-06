import { Route, Routes } from 'react-router-dom'
import './App.css'
import Accueil from './pages/Accueil'
import About from './pages/About'
import NotFound from './pages/NotFound'
import KabbaleDetail from './pages/KabbaleDetail'
import KabbaleEdit from './pages/KabbaleEdit'

function App() {
  return (
      <Routes>
        <Route index element={<Accueil />} />
        <Route path="about" element={<About />} /> 
        <Route path="kabbale/:id" element={<KabbaleDetail />} />
        <Route path="kabbale/:id/edit" element={<KabbaleEdit />} />
        <Route path="*" element={<NotFound />} />
      </Routes>


  )
}

export default App
