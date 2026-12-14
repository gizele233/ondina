import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'

const instagramUrl = 'https://www.instagram.com/ondina_joias/'

export function ContactSection() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#EDE3D3] px-6 py-24 md:py-32"
    >
      {/* Ondas decorativas */}
      <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full border border-[#D4B984]/40" />

      <div className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 rounded-full border border-[#D4B984]/40" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-[#81786D]">
          Um encontro especial
        </p>

        <h2 className="font-[var(--font-heading)] text-5xl leading-tight text-[#718FA1] md:text-7xl">
          Vamos encontrar
          <br />
          sua próxima peça?
        </h2>

        <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#81786D]">
          Acompanhe a Ondina e descubra nossas criações,
          novidades e peças disponíveis.
        </p>

        <motion.a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
          className="mt-10 inline-flex items-center gap-3 bg-[#718FA1] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#5F7E90]"
        >
          <FaInstagram size={16} />
          Conheça nosso Instagram
          <ArrowUpRight size={15} />
        </motion.a>

        <p className="mt-6 text-xs tracking-wider text-[#81786D]">
          @ondina_joias
        </p>
      </motion.div>
    </section>
  )
}
