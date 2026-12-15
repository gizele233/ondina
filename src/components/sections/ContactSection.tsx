import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa'

const instagramUrl = 'https://www.instagram.com/ondina_joias/'

export function ContactSection() {
  return (
    <section
      id="contato"
      className="relative isolate overflow-hidden bg-[#E2F0F5] px-6 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 25, 0], rotate: [0, 8, 0] }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/60"
        />

        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-48 -right-24 h-[520px] w-[520px] rounded-full border border-[#D4B984]/40"
        />

        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-white/40 blur-3xl" />

        <motion.span
          animate={{ y: [0, -10, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute left-[16%] top-[28%] h-2 w-2 rounded-full bg-[#D4B984]"
        />

        <motion.span
          animate={{ y: [0, 12, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute bottom-[25%] right-[18%] h-3 w-3 rounded-full border border-[#D4B984]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <p className="mb-5 text-[9px] font-medium uppercase tracking-[0.35em] text-[#81786D] md:text-[10px]">
          Um encontro especial
        </p>

        <h2 className="font-[var(--font-heading)] text-5xl leading-[1.12] text-[#718FA1] sm:text-6xl md:text-7xl">
          A beleza está
          <br />
          nos encontros.
        </h2>

        <div className="mx-auto my-7 flex w-20 items-center justify-center gap-2">
          <span className="h-px flex-1 bg-[#D4B984]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4B984]" />
          <span className="h-px flex-1 bg-[#D4B984]" />
        </div>

        <p className="mx-auto max-w-lg text-xs leading-8 text-[#81786D] md:text-sm">
          Acompanhe a Ondina, descubra nossas criações e fique
          por dentro das novidades. Será um prazer ter você
          pertinho da nossa marca.
        </p>

        <motion.a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#718FA1] px-8 py-4 text-[9px] font-medium uppercase tracking-[0.18em] text-white shadow-lg shadow-[#718FA1]/15 transition-colors duration-300 hover:bg-[#5F7E90]"
        >
          <FaInstagram size={15} />
          Conheça nosso Instagram
          <ArrowUpRight size={15} strokeWidth={1.5} />
        </motion.a>

        <p className="mt-6 text-[10px] tracking-[0.2em] text-[#81786D]">
          @ondina_joias
        </p>
      </motion.div>

      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-16 w-full text-[#FAF8F5]"
        aria-hidden="true"
      >
        <path
          d="M0 65 C240 110 420 15 720 55 C1020 95 1200 25 1440 60 V120 H0 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  )
}
