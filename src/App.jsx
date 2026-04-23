// App.jsx — router principal de la floristería
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import { Navbar, Footer, WhatsAppButton } from "./components/layout/Layout"
import Home from "./pages/Home"
import { CatalogoPage, GaleriaPage, PedidosPage } from "./pages/Pages"

const App = () => {
  const location = useLocation()
  return (
    <div className="min-h-screen" style={{ background: "#faf6f1" }}>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"         element={<Home />} />
          <Route path="/catalogo" element={<CatalogoPage />} />
          <Route path="/galeria"  element={<GaleriaPage />} />
          <Route path="/pedidos"  element={<PedidosPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
export default App
