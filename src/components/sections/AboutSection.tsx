import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-[#FAF8F5] px-6 py-20 md:px-12 md:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#E2F0F5]/60 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#EDE3D3]/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">

        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative mx-auto flex aspect-[5/4] w-full max-w-[600px] items-center justify-center"
        >

          <motion.div
            animate={{ scale: [1, 1.025, 1] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-[5%] overflow-hidden rounded-[48%_52%_43%_57%/48%_43%_57%_52%] bg-gradient-to-br from-[#E2F0F5] via-[#C2DBEB] to-[#EDE3D3]"
          >
            <div className="absolute -right-10 top-0 h-2/3 w-2/3 rounded-full bg-white/40 blur-3xl" />
            <div className="absolute -bottom-20 -left-10 h-2/3 w-2/3 rounded-full bg-[#FAF8F5]/70 blur-3xl" />
          </motion.div>

          <div className="absolute inset-[2%] rounded-[48%_52%_43%_57%/48%_43%_57%_52%] border border-[#D4B984]/70" />

          <motion.svg
            viewBox="0 0 240 240"
            fill="none"
            className="relative z-10 h-[48%] w-[48%] drop-shadow-sm"
            animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            aria-hidden="true"
          >
            <path
              d="M120 205 C55 190 35 135 47 91 C59 48 91 25 120 20 C149 25 181 48 193 91 C205 135 185 190 120 205Z"
              stroke="#D4B984"
              strokeWidth="2"
            />
            <path d="M120 205 L120 21" stroke="#D4B984" strokeWidth="1.5" />
            <path d="M120 205 L47 91" stroke="#D4B984" strokeWidth="1.5" />
            <path d="M120 205 L75 57" stroke="#D4B984" strokeWidth="1.5" />
            <path d="M120 205 L165 57" stroke="#D4B984" strokeWidth="1.5" />
            <path d="M120 205 L193 91" stroke="#D4B984" strokeWidth="1.5" />
            <path
              d="M47 91 Q120 120 193 91"
              stroke="#D4B984"
              strokeWidth="1"
              opacity="0.7"
            />
            <path
              d="M65 145 Q120 163 175 145"
              stroke="#D4B984"
              strokeWidth="1"
              opacity="0.7"
            />
          </motion.svg>

          <svg
            viewBox="0 0 600 300"
            fill="none"
            className="absolute -bottom-[4%] -right-[15%] w-[75%]"
            aria-hidden="true"
          >
            <motion.path
              d="M0 120 C100 40 180 200 290 110 S470 30 620 100"
              stroke="#D4B984"
              strokeWidth="1.3"
              animate={{ pathLength: [0.7, 1, 0.7] }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <path
              d="M0 155 C100 75 180 235 290 145 S470 65 620 135"
              stroke="#D4B984"
              strokeWidth="1"
              opacity="0.55"
            />
          </svg>

          <motion.span
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute right-[13%] top-[12%] h-5 w-5 rounded-full border border-[#D4B984] bg-[#FAF8F5]"
          />

          <span className="absolute bottom-[17%] left-[13%] h-2.5 w-2.5 rounded-full bg-[#D4B984]" />

          <span className="absolute bottom-[9%] left-[20%] font-[var(--font-heading)] text-xl italic text-[#718FA1]">
            essência
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
          className="mx-auto max-w-xl text-center md:mx-0 md:text-left"
        >
          <p className="mb-5 text-[9px] font-medium uppercase tracking-[0.35em] text-[#D4B984] md:text-[10px]">
            A essência da marca
          </p>

          <h2 className="font-[var(--font-heading)] text-5xl leading-[1.12] text-[#718FA1] sm:text-6xl">
            Sobre a
            <br />
            <span className="italic">Ondina.</span>
          </h2>

          <div className="my-7 flex items-center justify-center gap-3 md:justify-start">
            <span className="h-px w-12 bg-[#D4B984]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4B984]" />
          </div>

          <div className="space-y-4 text-xs leading-8 text-[#81786D] md:text-sm">
            <p>
              A Ondina nasce do encanto pelas pequenas coisas e
              pela beleza que existe nos detalhes.
            </p>

            <p>
              Nossas joias em miçangas são feitas à mão, com
              combinações de cores, formas e delicadeza que
              tornam cada criação especial.
            </p>

            <p>
              Inspirada pela leveza do mar, a Ondina celebra
              a individualidade e a beleza de usar algo que
              carrega personalidade.
            </p>
          </div>

          <p className="mt-7 font-[var(--font-heading)] text-xl italic text-[#718FA1] sm:text-2xl">
            Cada peça, uma pequena expressão de beleza.
          </p>

          <a
            href="#pecas"
            className="group mt-8 inline-flex items-center gap-3 border-b border-[#D4B984] pb-2 text-[9px] uppercase tracking-[0.18em] text-[#718FA1] transition-colors hover:text-[#D4B984]"
          >
            Conheça nossas peças
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
