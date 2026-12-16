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
        className="relative mx-auto aspect-[5/4] w-full max-w-[600px]"
      >
        <motion.div
          animate={{ scale: [1, 1.015, 1] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-[5%] overflow-hidden rounded-[48%_52%_43%_57%/48%_43%_57%_52%] shadow-[0_20px_60px_rgba(113,143,161,0.12)]"
        >
          <img
            src="/images/about_img.jpg"
            alt="Detalhes do processo artesanal de criação das joias Ondina"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#718FA1]/20 via-transparent to-white/10" />
        </motion.div>

        <div className="absolute inset-[2%] rounded-[48%_52%_43%_57%/48%_43%_57%_52%] border border-[#D4B984]/70" />

        <motion.span
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute right-[5%] top-[8%] h-5 w-5 rounded-full border border-[#D4B984] bg-[#FAF8F5]"
        />

        <span className="absolute bottom-[9%] left-[12%] font-[var(--font-heading)] text-xl italic text-[#718FA1]">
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
