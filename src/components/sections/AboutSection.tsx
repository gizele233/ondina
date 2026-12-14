
import { motion } from 'motion/react'

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-[#FAF8F5] px-6 py-24 md:px-12 lg:py-36"
    >

      <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-[#E2F0F5]/70 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-[#EDE3D3]/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto flex aspect-[4/5] w-full max-w-md items-center justify-center"
        >
          <div className="absolute inset-[8%] rounded-t-full rounded-b-[48%] border border-[#D4B984]/60" />

          <div className="absolute inset-[14%] rounded-t-full rounded-b-[48%] bg-gradient-to-br from-[#E2F0F5] via-[#C2DBEB] to-[#EDE3D3]" />

          <div className="relative z-10 flex h-48 w-48 items-center justify-center rounded-full border border-white/80 bg-[#FAF8F5]/70 shadow-[0_12px_50px_rgba(113,143,161,0.12)] backdrop-blur-sm">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#D4B984]/70">
              <span className="font-[var(--font-heading)] text-7xl italic text-[#718FA1]">
                O
              </span>
            </div>
          </div>

          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-[13%] top-[18%] h-5 w-5 rounded-full border border-[#D4B984] bg-[#FAF8F5]"
          />

          <span className="absolute bottom-[15%] left-[15%] h-3 w-3 rounded-full bg-[#D4B984]" />

          <span className="absolute bottom-[20%] right-[10%] font-[var(--font-heading)] text-xl italic text-[#718FA1]">
            essência
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-[#D4B984]">
            Sobre a marca
          </p>

          <h2 className="font-[var(--font-heading)] text-5xl leading-tight text-[#718FA1] md:text-6xl">
            A beleza está
            <br />
            nos detalhes.
          </h2>

          <div className="my-7 h-px w-16 bg-[#D4B984]" />

          <div className="space-y-5 text-sm leading-8 text-[#81786D]">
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

          <p className="mt-9 font-[var(--font-heading)] text-2xl italic text-[#718FA1]">
            Cada peça, uma pequena expressão de beleza.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
