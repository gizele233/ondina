import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ProductCard } from './ProductCard'
import { ProductModal } from './ProductModal'
import type { Product, ProductCategory } from '../../types/product'
import { ProductPreview } from './ProductPreview'
interface CatalogSectionProps {
  products?: Product[]
  whatsappNumber?: string
}

const categories: { label: string; value: ProductCategory | 'all' }[] = [
  { label: 'Todas as peças', value: 'all' },
  { label: 'Pulseiras', value: 'pulseira' },
  { label: 'Colares', value: 'colar' },
  { label: 'Brincos', value: 'brinco' },
  { label: 'Conjuntos', value: 'conjunto' },
  { label: 'Outros', value: 'outro' },
]

export function CatalogSection({
  products = [],
  whatsappNumber,
}: CatalogSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'all'
  >('all')

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const isVisible = product.status !== 'sold'
      const matchesCategory =
        selectedCategory === 'all' ||
        product.category === selectedCategory

      return isVisible && matchesCategory
    })
  }, [products, selectedCategory])

  const availableProducts = products.filter(
    (product) => product.status !== 'sold',
  )

  const getCategoryCount = (category: ProductCategory | 'all') => {
    if (category === 'all') return availableProducts.length

    return availableProducts.filter(
      (product) => product.category === category,
    ).length
  }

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
          className="mb-12 text-center"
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

        {/* Filtros de categoria */}
        {availableProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 flex flex-wrap items-center justify-center gap-3"
            aria-label="Filtrar peças por categoria"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category.value
              const count = getCategoryCount(category.value)

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setSelectedCategory(category.value)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-5 py-2.5 text-xs tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'border-[#718FA1] bg-[#718FA1] text-white shadow-sm'
                      : 'border-[#718FA1]/30 bg-[#FAF8F5]/60 text-[#718FA1] hover:border-[#718FA1] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {category.label}

                  <span className="ml-2 opacity-70">
                    {count}
                  </span>
                </button>
              )
            })}
          </motion.div>
        )}

        {/* Catálogo */}
        {visibleProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <ProductCard
                  product={product}
                  onSelect={setSelectedProduct}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : availableProducts.length > 0 ? (
          <div className="py-16 text-center">
            <h3 className="font-[var(--font-heading)] text-3xl text-[#718FA1]">
              Ainda não temos peças nessa categoria
            </h3>

            <p className="mt-4 text-sm text-[#81786D]">
              Que tal explorar outras criações da Ondina?
            </p>

            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className="mt-6 text-xs uppercase tracking-widest text-[#718FA1] underline underline-offset-4"
            >
              Ver todas as peças
            </button>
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
            {import.meta.env.DEV && visibleProducts.length === 0 && (
            <ProductPreview whatsappNumber={whatsappNumber} />
            )}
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
