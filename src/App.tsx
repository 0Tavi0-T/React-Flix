import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages.tsx/home'
import DetalhesFilme from './pages.tsx/DetalhesFilme'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detalhes/:id" element={<DetalhesFilme />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App