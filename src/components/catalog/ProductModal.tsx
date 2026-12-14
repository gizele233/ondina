import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product } from '../../types/product'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  whatsappNumber?: string
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price)

export function ProductModal({
  product,
  onClose,
  whatsappNumber,
}: ProductModalProps) {
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    setActiveImage(0)
  }, [product?.id])

  useEffect(() => {
    if (!product) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [product, onClose])

  const images = product?.images ?? []
  const hasMultipleImages = images.length > 1

  const nextImage = () => {
    setActiveImage((current) => (current + 1) % images.length)
  }

  const previousImage = () => {
    setActiveImage((current) =>
      (current - 1 + images.length) % images.length,
    )
  }

  const whatsappUrl =
    product && whatsappNumber
      ? `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
          `Olá! Tenho interesse na peça "${product.name}" da Ondina.`,
        )}`
      : undefined

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#343D40]/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="relative my-auto grid w-full max-w-4xl overflow-hidden bg-[#FAF8F5] md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#FAF8F5]/90 text-[#718FA1] transition-colors hover:bg-[#E2F0F5]"
            >
              <X size={20} />
            </button>

            {/* Galeria */}
            <div className="relative flex min-h-[300px] items-center justify-center bg-[#E2F0F5]">
              {images.length > 0 ? (
                <>
                  <img
                    src={images[activeImage]}
                    alt={`${product.name} - imagem ${activeImage + 1}`}
                    className="h-full max-h-[560px] w-full object-cover"
                  />

                  {hasMultipleImages && (
                    <>
                      <button
                        type="button"
                        onClick={previousImage}
                        aria-label="Imagem anterior"
                        className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#718FA1]"
                      >
                        <ChevronLeft size={20} />
                      </button>

                      <button
                        type="button"
                        onClick={nextImage}
                        aria-label="Próxima imagem"
                        className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#718FA1]"
                      >
                        <ChevronRight size={20} />
                      </button>

                      <div className="absolute bottom-4 flex gap-2">
                        {images.map((image, index) => (
                          <button
                            key={`${image}-${index}`}
                            type="button"
                            onClick={() => setActiveImage(index)}
                            aria-label={`Ver imagem ${index + 1}`}
                            aria-current={activeImage === index}
                            className={`h-2 w-2 rounded-full transition-colors ${
                              activeImage === index
                                ? 'bg-[#718FA1]'
                                : 'bg-[#FAF8F5]/80'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <p className="text-xs uppercase tracking-widest text-[#718FA1]">
                  Fotos em breve
                </p>
              )}
            </div>

            {/* Informações */}
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#D4B984]">
                Uma criação Ondina
              </p>

              <h2
                id="product-modal-title"
                className="font-[var(--font-heading)] text-4xl text-[#718FA1]"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-xs uppercase tracking-widest text-[#81786D]">
                {product.category}
              </p>

              <p className="mt-6 text-sm leading-7 text-[#81786D]">
                {product.description}
              </p>

              <p className="mt-8 font-[var(--font-heading)] text-3xl text-[#718FA1]">
                {formatPrice(product.price)}
              </p>

              <p className="mt-3 text-xs text-[#81786D]">
                {product.status === 'available'
                  ? 'Peça disponível'
                  : product.status === 'reserved'
                    ? 'Esta peça está reservada.'
                    : 'Esta peça já encontrou seu novo lar.'}
              </p>

              {product.status === 'available' && whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center bg-[#718FA1] px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#5F7E90]"
                >
                  Quero essa peça
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="mt-5 text-[10px] uppercase tracking-widest text-[#81786D] underline underline-offset-4"
              >
                Continuar explorando
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
