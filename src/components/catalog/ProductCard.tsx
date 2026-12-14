import { motion } from 'motion/react'
import { ImageOff } from 'lucide-react'
import type { Product } from '../../types/product'

interface ProductCardProps {
  product: Product
  onSelect: (product: Product) => void
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price)

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const isReserved = product.status === 'reserved'
  const coverImage = product.images[0]

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="block w-full text-left"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#E2F0F5]">
          {coverImage ? (
            <img
              src={coverImage}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-[#718FA1]/60">
              <ImageOff size={32} strokeWidth={1} />
              <span className="text-[10px] uppercase tracking-widest">
                Foto em breve
              </span>
            </div>
          )}

          {isReserved && (
            <span className="absolute left-4 top-4 bg-[#FAF8F5]/90 px-3 py-2 text-[9px] uppercase tracking-widest text-[#81786D]">
              Reservada
            </span>
          )}

          <span className="absolute bottom-4 right-4 translate-y-2 bg-[#FAF8F5]/95 px-4 py-3 text-[9px] uppercase tracking-widest text-[#718FA1] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Ver detalhes
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 pt-4">
          <div>
            <h3 className="font-[var(--font-heading)] text-2xl text-[#718FA1]">
              {product.name}
            </h3>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-[#81786D]">
              {product.category}
            </p>
          </div>

          <span className="pt-1 text-sm text-[#81786D]">
            {formatPrice(product.price)}
          </span>
        </div>
      </button>
    </motion.article>
  )
}
