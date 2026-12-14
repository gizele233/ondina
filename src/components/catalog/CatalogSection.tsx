import { useState } from 'react'
import { motion } from 'motion/react'
import { ProductCard } from './ProductCard'
import { ProductModal } from './ProductModal'
import type { Product } from '../../types/product'

interface CatalogSectionProps {
  products?: Product[]
  whatsappNumber?: string
}

export function CatalogSection({
  products = [],
  whatsappNumber,
}: CatalogSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const visibleProducts = products.filter(
    (product) => product.status !== 'sold',
  )

  return (
    <section
      id="pecas"
      className="bg-[#E2F0F5] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#81786D]">
            Feitas com carinho, uma a uma
          </p>

          <h2 className="font-[var(--font-heading)] text-5xl text-[#718FA1] md:text-6xl">
            Nossas peças
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#81786D]">
            Cada criação tem sua própria essência.
            Descubra as peças disponíveis e encontre aquela
            que combina com você.
          </p>
        </motion.div>

        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mx-auto flex max-w-xl flex-col items-center py-16 text-center">
            <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#D4B984]/60">
              <span className="font-[var(--font-heading)] text-4xl italic text-[#D4B984]">
                O
              </span>
            </div>

            <h3 className="font-[var(--font-heading)] text-3xl text-[#718FA1]">
              Nossas primeiras criações estão chegando
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#81786D]">
              Estamos preparando cada detalhe para apresentar
              peças especiais, feitas à mão e com muito carinho.
              Em breve, você poderá conhecer nosso catálogo.
            </p>
          </div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        whatsappNumber={whatsappNumber}
      />
    </section>
  )
}
