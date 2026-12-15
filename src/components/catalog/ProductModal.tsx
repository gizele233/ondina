
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ImageOff,
} from 'lucide-react'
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

const categoryLabels: Record<string, string> = {
  pulseira: 'Pulseira',
  colar: 'Colar',
  brinco: 'Brinco',
  conjunto: 'Conjunto',
  outro: 'Peça especial',
}

const focusStyles =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#718FA1] focus-visible:ring-offset-2'

export function ProductModal({
  product,
  onClose,
  whatsappNumber,
}: ProductModalProps) {
  const [activeImage, setActiveImage] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setActiveImage(0)
  }, [product?.id])

  useEffect(() => {
    if (!product) return

    const previousOverflow = document.body.style.overflow
    const previousElement = document.activeElement as HTMLElement | null

    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    const getFocusableElements = () =>
      dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab') {
        const elements = getFocusableElements()

        if (!elements?.length) return

        const first = elements[0]
        const last = elements[elements.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)

      previousElement?.focus()
    }
  }, [product, onClose])

  const images = product?.images ?? []
  const hasMultipleImages = images.length > 1

  const nextImage = () => {
    if (images.length <= 1) return

    setActiveImage((current) => (current + 1) % images.length)
  }

  const previousImage = () => {
    if (images.length <= 1) return

    setActiveImage(
      (current) => (current - 1 + images.length) % images.length,
    )
  }

  const whatsappUrl =
    product && whatsappNumber
      ? `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
          `Olá! Tenho interesse na peça "${product.name}" da Ondina.`,
        )}`
      : undefined

  const isReserved = product?.status === 'reserved'

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#343D40]/65 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative my-auto grid w-full max-w-5xl overflow-hidden bg-[#FAF8F5] shadow-2xl md:grid-cols-2"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes"
              className={`absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5]/95 text-[#718FA1] shadow-sm transition-colors hover:bg-[#E2F0F5] ${focusStyles}`}
            >
              <X size={19} strokeWidth={1.5} />
            </button>

            {/* Galeria de imagens */}
            <div className="flex min-h-[320px] flex-col bg-[#EDE3D3] sm:min-h-[480px]">
              <div className="relative flex flex-1 items-center justify-center overflow-hidden">
                {images.length > 0 ? (
                  <>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={images[activeImage]}
                        src={images[activeImage]}
                        alt={`${product.name} - imagem ${activeImage + 1}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="h-full max-h-[600px] min-h-[320px] w-full object-cover"
                      />
                    </AnimatePresence>

                    {hasMultipleImages && (
                      <>
                        <button
                          type="button"
                          onClick={previousImage}
                          aria-label="Imagem anterior"
                          className={`absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#718FA1] shadow-sm transition-colors hover:bg-white ${focusStyles}`}
                        >
                          <ChevronLeft size={20} />
                        </button>

                        <button
                          type="button"
                          onClick={nextImage}
                          aria-label="Próxima imagem"
                          className={`absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#718FA1] shadow-sm transition-colors hover:bg-white ${focusStyles}`}
                        >
                          <ChevronRight size={20} />
                        </button>

                        <span
                          className="absolute bottom-4 right-4 bg-[#FAF8F5]/90 px-3 py-2 text-[9px] tracking-widest text-[#718FA1]"
                          aria-live="polite"
                        >
                          {activeImage + 1} / {images.length}
                        </span>
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-3 text-[#718FA1]/60">
                    <ImageOff size={34} strokeWidth={1} />
                    <span className="text-[9px] uppercase tracking-[0.2em]">
                      Fotos em breve
                    </span>
                  </div>
                )}
              </div>

              {/* Miniaturas */}
              {hasMultipleImages && (
                <div className="flex gap-2 overflow-x-auto bg-[#FAF8F5] p-3">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`Ver imagem ${index + 1}`}
                      aria-pressed={activeImage === index}
                      className={`h-16 w-14 shrink-0 overflow-hidden border-2 transition-all ${focusStyles} ${
                        activeImage === index
                          ? 'border-[#718FA1] opacity-100'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Informações do produto */}
            <div className="flex flex-col justify-center overflow-y-auto p-7 sm:p-12">
              <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-[#D4B984]">
                Uma criação Ondina
              </p>

              <h2
                id="product-modal-title"
                className="font-[var(--font-heading)] text-4xl leading-tight text-[#718FA1] sm:text-5xl"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-[#81786D]">
                {categoryLabels[product.category] ?? 'Peça especial'}
              </p>

              <div className="my-7 h-px w-12 bg-[#D4B984]" />

              <p className="text-sm leading-8 text-[#81786D]">
                {product.description ||
                  'Uma criação artesanal feita com carinho e atenção a cada detalhe.'}
              </p>

              <p className="mt-8 font-[var(--font-heading)] text-4xl text-[#718FA1]">
                {formatPrice(product.price)}
              </p>

              <div className="mt-5">
                {product.status === 'available' ? (
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#718FA1]">
                    <span className="h-2 w-2 rounded-full bg-[#9BBBA7]" />
                    Disponível
                  </span>
                ) : isReserved ? (
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#81786D]">
                    <span className="h-2 w-2 rounded-full bg-[#D4B984]" />
                    Peça reservada
                  </span>
                ) : (
                  <span className="text-xs text-[#81786D]">
                    Essa peça já encontrou seu novo lar.
                  </span>
                )}
              </div>

              {product.status === 'available' && whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-9 inline-flex w-full items-center justify-center gap-3 bg-[#718FA1] px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#5F7E90] ${focusStyles}`}
                >
                  <MessageCircle size={16} strokeWidth={1.5} />
                  Quero essa peça
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className={`mt-6 text-center text-[9px] uppercase tracking-[0.2em] text-[#81786D] underline underline-offset-4 transition-colors hover:text-[#718FA1] ${focusStyles}`}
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
