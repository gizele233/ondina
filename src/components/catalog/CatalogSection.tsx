import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

import { ProductCard } from './ProductCard'
import { ProductModal } from './ProductModal'
import { ProductPreview } from './ProductPreview'

import type { Product, ProductCategory } from '../../types/product'

interface CatalogSectionProps {
  products?: Product[]
  whatsappNumber?: string
}

const categories: {
  label: string
  value: ProductCategory | 'all'
}[] = [
  { label: 'Todas', value: 'all' },
  { label: 'Pulseiras', value: 'pulseira' },
  { label: 'Colares', value: 'colar' },
  { label: 'Brincos', value: 'brinco' },
  { label: 'Conjuntos', value: 'conjunto' },
  { label: 'Outros', value: 'outro' },
]

const focusStyles =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#718FA1] focus-visible:ring-offset-4'

export function CatalogSection({
  products = [],
  whatsappNumber,
}: CatalogSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'all'
  >('all')

  const availableProducts = useMemo(
    () => products.filter((product) => product.status !== 'sold'),
    [products],
  )

  const visibleCategories = useMemo(
    () =>
      categories.filter(
        (category) =>
          category.value === 'all' ||
          availableProducts.some(
            (product) => product.category === category.value,
          ),
      ),
    [availableProducts],
  )

  const visibleProducts = useMemo(
    () =>
      availableProducts.filter(
        (product) =>
          selectedCategory === 'all' ||
          product.category === selectedCategory,
      ),
    [availableProducts, selectedCategory],
  )

  
  useEffect(() => {
    const categoryStillExists = visibleCategories.some(
      (category) => category.value === selectedCategory,
    )

    if (!categoryStillExists) {
      setSelectedCategory('all')
    }
  }, [visibleCategories, selectedCategory])

  useEffect(() => {
    if (!selectedProduct) return

    const currentProduct = availableProducts.find(
      (product) => product.id === selectedProduct.id,
    )

    if (!currentProduct) {
      setSelectedProduct(null)
    }
  }, [availableProducts, selectedProduct])

  return (
    <section
      id="pecas"
      aria-labelledby="catalog-title"
      className="relative overflow-hidden bg-[#FAF8F5] px-6 py-20 md:px-12 md:py-28"
    >

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#E2F0F5]/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px]">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex items-center gap-5 md:mb-12"
        >
          <div className="h-px flex-1 bg-[#D4B984]/50" />

          <div className="shrink-0 text-center">
            <p className="text-[9px] uppercase tracking-[0.32em] text-[#81786D] md:text-[10px]">
              Descubra a delicadeza artesanal
            </p>

            <h2
              id="catalog-title"
              className="mt-2 font-[var(--font-heading)] text-3xl text-[#718FA1] sm:text-4xl"
            >
              Nossas peças
            </h2>
          </div>

          <div className="h-px flex-1 bg-[#D4B984]/50" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mb-10 max-w-xl text-center text-xs leading-7 text-[#81786D] md:mb-12 md:text-sm"
        >
          Criações feitas à mão, inspiradas na beleza do mar.
          Cada peça tem sua própria essência, esperando encontrar
          alguém que se encante por ela.
        </motion.p>

        {availableProducts.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            aria-label="Filtrar peças por categoria"
            className="mb-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:mb-12"
          >
            {visibleCategories.map((category) => {
              const isActive = selectedCategory === category.value

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setSelectedCategory(category.value)}
                  aria-pressed={isActive}
                  className={`relative rounded-sm py-2 text-[9px] uppercase tracking-[0.16em] transition-colors duration-300 md:text-[10px] ${focusStyles} ${
                    isActive
                      ? 'text-[#718FA1]'
                      : 'text-[#81786D]/75 hover:text-[#718FA1]'
                  }`}
                >
                  {category.label}

                  {isActive && (
                    <motion.span
                      layoutId="active-catalog-filter"
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-[#D4B984]"
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </button>
              )
            })}
          </motion.nav>
        )}

        {visibleProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6"
          >
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.4,
                    ease: 'easeOut',
                  }}
                >
                  <ProductCard
                    product={product}
                    onSelect={setSelectedProduct}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : availableProducts.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 text-center"
          >
            <h3 className="font-[var(--font-heading)] text-3xl text-[#718FA1]">
              Ainda não temos peças nessa categoria
            </h3>

            <p className="mt-4 text-xs leading-7 text-[#81786D]">
              Que tal explorar outras criações da Ondina?
            </p>

            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`mt-6 text-[9px] uppercase tracking-[0.2em] text-[#718FA1] underline underline-offset-4 transition-colors hover:text-[#D4B984] ${focusStyles}`}
            >
              Ver todas as peças
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto flex max-w-xl flex-col items-center py-12 text-center md:py-16"
          >
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#D4B984]/60 bg-[#E2F0F5]/40">
              <span className="font-[var(--font-heading)] text-4xl italic text-[#D4B984]">
                O.
              </span>
            </div>

            <h3 className="font-[var(--font-heading)] text-3xl text-[#718FA1] md:text-4xl">
              Nossas primeiras criações estão chegando
            </h3>

            <p className="mt-4 max-w-md text-xs leading-7 text-[#81786D] md:text-sm">
              Estamos preparando cada detalhe para apresentar
              peças especiais, feitas à mão e com muito carinho.
              Em breve, você poderá conhecer nosso catálogo.
            </p>

            {import.meta.env.DEV && (
              <ProductPreview whatsappNumber={whatsappNumber} />
            )}
          </motion.div>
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
