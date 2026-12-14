import { Header } from './components/layout/Header'
import { Hero } from './components/layout/Hero'
import { CatalogSection } from './components/catalog/CatalogSection'

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <CatalogSection products={[]} />

        <section
          id="sobre"
          className="flex min-h-[45vh] items-center justify-center bg-[#FAF8F5] px-6"
        >
          <h2 className="font-[var(--font-heading)] text-5xl text-[#718FA1]">
            A essência da Ondina
          </h2>
        </section>

        <section
          id="contato"
          className="flex min-h-[35vh] items-center justify-center bg-[#EDE3D3] px-6"
        >
          <h2 className="font-[var(--font-heading)] text-5xl text-[#718FA1]">
            Vamos conversar?
          </h2>
        </section>
      </main>
    </>
  )
}

export default App
