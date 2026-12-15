import { useState } from 'react'
import { Eye } from 'lucide-react'
import { ProductModal } from './ProductModal'
import type { Product } from '../../types/product'

interface ProductPreviewProps {
  whatsappNumber?: string
}

const demoProduct: Product = {
  id: 'ondina-demo-preview',
  name: 'Pulseira Exemplo',
  description:
    'Esta é uma peça demonstrativa para visualizar como as criações da Ondina serão apresentadas. Aqui aparecerá a descrição real, com detalhes sobre materiais, cores e acabamento.',
  price: 59.90,
  category: 'pulseira',
  images: [],
  status: 'available',
  createdAt: new Date().toISOString(),
}

export function ProductPreview({
  whatsappNumber,
}: ProductPreviewProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className="mt-12 flex flex-col items-center text-center">
        <p className="mb-4 text-[9px] uppercase tracking-[0.25em] text-[#81786D]">
          Área de demonstração
        </p>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-3 border border-[#718FA1]/40 bg-[#FAF8F5]/70 px-6 py-3 text-[10px] uppercase tracking-[0.18em] text-[#718FA1] transition-all duration-300 hover:border-[#718FA1] hover:bg-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#718FA1]"
        >
          <Eye size={15} strokeWidth={1.5} />
          Visualizar exemplo de produto
        </button>

        <p className="mt-3 max-w-sm text-[10px] leading-5 text-[#81786D]">
          Prévia temporária para testar a apresentação das peças.
          Este produto não faz parte do catálogo.
        </p>
      </div>

      <ProductModal
        product={isOpen ? demoProduct : null}
        onClose={() => setIsOpen(false)}
        whatsappNumber={whatsappNumber}
      />
    </>
  )
}
