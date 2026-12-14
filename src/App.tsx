import { Header } from './components/layout/Header'
import { Hero } from './components/layout/Hero'

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <section
          id="pecas"
          className="flex min-h-[60vh] items-center justify-center bg-[#E2F0F5] px-6"
        >
          <div className="text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#81786D]">
              Nosso catálogo
            </p>
            <h2 className="font-[var(--font-heading)] text-5xl text-[#718FA1]">
              Peças especiais
            </h2>
            <p className="mt-4 text-sm text-[#81786D]">
              Em breve, nossas primeiras criações.
            </p>
          </div>
        </section>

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
