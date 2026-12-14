import { Header } from './components/layout/Header'
import { Hero } from './components/layout/Hero'
import { Footer } from './components/layout/Footer'
import { CatalogSection } from './components/catalog/CatalogSection'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { useProducts } from './hooks/useProducts'

function App() {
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
          <CatalogSection products={products} />
        )}

        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}

export default App
