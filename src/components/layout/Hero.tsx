import { motion } from 'motion/react'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#FAF8F5] px-6 pt-24"
    >
      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-20 h-[420px] w-[420px] rounded-full bg-[#E2F0F5] opacity-70 blur-3xl" />

        <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[#EDE3D3] opacity-60 blur-3xl" />

        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, 4, 0] }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute right-[12%] top-[22%] hidden h-5 w-5 rounded-full bg-[#D4B984]/70 md:block"
        />

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-[25%] right-[8%] hidden h-3 w-3 rounded-full bg-[#C2DBEB] md:block"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 py-16 md:grid-cols-2 md:gap-10 lg:py-24">

        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="z-10 text-center md:text-left"
        >
          <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.35em] text-[#81786D]">
            A delicadeza de ser única
          </p>

          <h1 className="font-[var(--font-heading)] text-6xl font-medium leading-[1.05] text-[#718FA1] sm:text-7xl lg:text-8xl">
            Pequenos
            <br />
            detalhes,
            <br />
            <span className="italic text-[#D4B984]">grandes</span>
            <br />
            encantos.
          </h1>

          <p className="mx-auto mt-8 max-w-md text-sm leading-7 text-[#81786D] md:mx-0">
            Joias artesanais em miçangas, criadas à mão
            para acompanhar a beleza de cada momento.
          </p>

          <a
            href="#pecas"
            className="mt-9 inline-flex items-center gap-4 border border-[#718FA1] px-8 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#718FA1] transition-all duration-300 hover:bg-[#718FA1] hover:text-white"
          >
            Conheça nossas peças
            <span aria-hidden="true">→</span>
          </a>
        </motion.div>

        {/* Composição visual abstrata */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex aspect-[4/5] w-full max-w-[440px] items-center justify-center"
        >
          <div className="absolute inset-[8%] rounded-t-full rounded-b-[48%] border border-[#D4B984]/50" />

          <div className="absolute inset-[14%] rounded-t-full rounded-b-[48%] bg-gradient-to-b from-[#E2F0F5] via-[#C2DBEB] to-[#EDE3D3] opacity-80" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-white/80 bg-[#FAF8F5]/70 shadow-[0_12px_50px_rgba(113,143,161,0.12)] backdrop-blur-sm"
          >
            <div className="h-24 w-24 rounded-full border-[10px] border-[#D4B984]/70 shadow-inner" />
          </motion.div>

          <span className="absolute bottom-[15%] left-[15%] h-5 w-5 rounded-full bg-[#FAF8F5] shadow-[0_2px_12px_rgba(113,143,161,0.2)]" />

          <span className="absolute right-[15%] top-[20%] h-3 w-3 rounded-full bg-[#D4B984]" />

          <span className="absolute bottom-[25%] right-[12%] font-[var(--font-heading)] text-lg italic text-[#718FA1]">
            feito à mão
          </span>
        </motion.div>
      </div>

      {/* Indicador de rolagem */}
      <motion.a
        href="#pecas"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.3em] text-[#81786D]"
      >
        Explore
      </motion.a>
    </section>
  )
}
