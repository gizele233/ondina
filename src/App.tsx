
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { Header } from './components/layout/Header'
import { Hero } from './components/layout/Hero'
import { Footer } from './components/layout/Footer'
import { CatalogSection } from './components/catalog/CatalogSection'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { useProducts } from './hooks/useProducts'
import { Admin } from './pages/Admin'
import RequestPasswordReset from './pages/RequestPasswordReset'
import UpdatePassword from './pages/UpdatePassword'

function Home() {
  const { products, loading, error, refetch } = useProducts()

  return (
    <>
      <Header />

      <main>
        <Hero />

        {loading && (
          <section className="py-16 text-center" role="status">
            <p>Preparando nossas peças para você...</p>
          </section>
        )}

        {!loading && error && (
          <section className="py-16 text-center" role="alert">
            <p className="mb-4">{error}</p>

            <button
              onClick={() => void refetch()}
              className="rounded-full border px-6 py-3"
            >
              Tentar novamente
            </button>
          </section>
        )}

        {!loading && !error && (
          <CatalogSection products={products} whatsappNumber="+5598987701498" />
        )}

        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route
          path="/admin/recuperar-senha"
          element={<RequestPasswordReset />}
        />
        <Route
          path="/admin/nova-senha"
          element={<UpdatePassword />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
