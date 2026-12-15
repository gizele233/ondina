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

const WHATSAPP_NUMBER = '5598987701498'

function Home() {
  const { products, loading, error, refetch } = useProducts()

  return (
    <>
      <Header />

      <main>
        <Hero />

        {loading && (
          <section
            className="flex min-h-64 items-center justify-center bg-[#FAF8F5] px-6 text-center"
            role="status"
            aria-live="polite"
          >
            <p className="font-[var(--font-heading)] text-2xl italic text-[#718FA1]">
              Preparando nossas peças para você...
            </p>
          </section>
        )}

        {!loading && error && (
          <section
            className="flex min-h-64 flex-col items-center justify-center gap-5 bg-[#FAF8F5] px-6 text-center"
            role="alert"
          >
            <p className="max-w-md text-sm text-[#81786D]">
              Não conseguimos carregar as peças neste momento.
              Tente novamente em instantes.
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="rounded-full border border-[#718FA1] px-6 py-3 text-xs uppercase tracking-widest text-[#718FA1] transition-colors hover:bg-[#E2F0F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#718FA1] focus-visible:ring-offset-4"
            >
              Tentar novamente
            </button>
          </section>
        )}

        {!loading && !error && (
          <CatalogSection
            products={products}
            whatsappNumber={WHATSAPP_NUMBER}
          />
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
