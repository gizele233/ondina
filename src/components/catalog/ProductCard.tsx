import { motion } from 'motion/react'
import { ArrowUpRight, ImageOff } from 'lucide-react'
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

const categoryLabels: Record<string, string> = {
  pulseira: 'Pulseira',
  colar: 'Colar',
  brinco: 'Brinco',
  conjunto: 'Conjunto',
  outro: 'Peça especial',
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const isReserved = product.status === 'reserved'
  const coverImage = product.images[0]

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="group"
    >
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`Ver detalhes de ${product.name}`}
        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#718FA1] focus-visible:ring-offset-4"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EDE3D3]">
          {coverImage ? (
            <motion.img
              src={coverImage}
              alt={product.name}
              loading="lazy"
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#FAF8F5] to-[#E2F0F5] text-[#718FA1]/50">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D4B984]/50">
                <ImageOff size={28} strokeWidth={1} />
              </div>

              <span className="text-[9px] uppercase tracking-[0.25em]">
                Foto em breve
              </span>

              <span className="font-[var(--font-heading)] text-2xl italic text-[#D4B984]/70">
                Ondina
              </span>
            </div>
          )}

          {isReserved && (
            <span className="absolute left-4 top-4 rounded-full bg-[#FAF8F5]/95 px-4 py-2 text-[9px] uppercase tracking-[0.15em] text-[#81786D] shadow-sm">
              Reservada
            </span>
          )}

          <span className="absolute bottom-4 right-4 flex translate-y-2 items-center gap-2 rounded-full bg-[#FAF8F5]/95 px-4 py-3 text-[9px] uppercase tracking-[0.15em] text-[#718FA1] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            Ver detalhes
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </span>
        </div>

        <div className="flex items-start justify-between gap-3 border-b border-[#718FA1]/15 py-5 transition-colors duration-300 group-hover:border-[#D4B984]">
          <div className="min-w-0">
            <h3 className="font-[var(--font-heading)] text-2xl text-[#718FA1] transition-colors duration-300 group-hover:text-[#81786D]">
              {product.name}
            </h3>

            <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#81786D]">
              {categoryLabels[product.category] ?? 'Peça especial'}
            </p>
          </div>

          <span className="shrink-0 pt-2 text-xs font-medium tracking-wide text-[#718FA1]">
            {formatPrice(product.price)}
          </span>
        </div>
      </button>
    </motion.article>
  )
}
