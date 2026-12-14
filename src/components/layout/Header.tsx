import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'motion/react'

const navigation = [
  { label: 'Início', href: '#inicio' },
  { label: 'Peças', href: '#pecas' },
  { label: 'A Ondina', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <motion.header
      animate={{
        backgroundColor: isScrolled
          ? 'rgba(250, 248, 245, 0.96)'
          : 'rgba(250, 248, 245, 0)',
        boxShadow: isScrolled
          ? '0 4px 24px rgba(113, 143, 161, 0.08)'
          : '0 0 0 rgba(0,0,0,0)',
      }}
      transition={{ duration: 0.3 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        <a
          href="#inicio"
          onClick={closeMenu}
          className="font-[var(--font-heading)] text-3xl font-semibold tracking-wide text-[#718FA1]"
          aria-label="Ondina - Página inicial"
        >
          ondina<span className="text-[#D4B984]">.</span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-2 text-xs tracking-[0.15em] text-[#81786D] transition-colors hover:text-[#718FA1]"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#D4B984] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-10 w-10 items-center justify-center text-[#718FA1] md:hidden"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="border-t border-[#EDE3D3] bg-[#FAF8F5] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="text-sm tracking-widest text-[#81786D]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.nav>
      )}
    </motion.header>
  )
}
