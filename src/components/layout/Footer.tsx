import { ArrowUp } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'

const instagramUrl = 'https://www.instagram.com/ondina_joias/'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#FAF8F5] px-6 pb-8 pt-16 md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col items-center justify-between gap-10 border-b border-[#EDE3D3] pb-12 md:flex-row">

          <div className="text-center md:text-left">
            <a
              href="#inicio"
              className="font-[var(--font-heading)] text-4xl font-semibold tracking-wide text-[#718FA1]"
            >
              ondina<span className="text-[#D4B984]">.</span>
            </a>

            <p className="mt-2 text-[9px] uppercase tracking-[0.35em] text-[#81786D]">
              Joias em miçangas
            </p>
          </div>

          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-wrap justify-center gap-x-7 gap-y-4"
          >
            <a href="#inicio" className="text-xs text-[#81786D] transition-colors hover:text-[#718FA1]">
              Início
            </a>

            <a href="#pecas" className="text-xs text-[#81786D] transition-colors hover:text-[#718FA1]">
              Peças
            </a>

            <a href="#sobre" className="text-xs text-[#81786D] transition-colors hover:text-[#718FA1]">
              Sobre
            </a>

            <a href="#contato" className="text-xs text-[#81786D] transition-colors hover:text-[#718FA1]">
              Contato
            </a>
          </nav>


          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Ondina"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B984]/70 text-[#718FA1] transition-all hover:bg-[#E2F0F5]"
          >
            <FaInstagram size={16} />
          </a>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center md:flex-row">
          <p className="text-[10px] tracking-wide text-[#81786D]">
            © {currentYear} Ondina. Todos os direitos reservados.
          </p>

          <p className="font-[var(--font-heading)] text-lg italic text-[#718FA1]">
            Feito com delicadeza.
          </p>

          <a
            href="#inicio"
            aria-label="Voltar ao início"
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#81786D] transition-colors hover:text-[#718FA1]"
          >
            Voltar ao topo
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
