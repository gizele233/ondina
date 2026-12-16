import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[680px] items-center overflow-hidden bg-[#E2F0F5] pt-20 md:min-h-[760px]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-32 h-[550px] w-[550px] rounded-full bg-white/50 blur-3xl" />

        <div className="absolute -bottom-48 left-[25%] h-[500px] w-[700px] rounded-full bg-[#C2DBEB]/60 blur-3xl" />

        <motion.div
          animate={{ x: [0, 15, 0], y: [0, -12, 0] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute right-[10%] top-[15%] h-3 w-3 rounded-full bg-[#D4B984]"
        />

        <motion.div
          animate={{ y: [0, 18, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-[20%] right-[35%] h-5 w-5 rounded-full border border-[#D4B984]/70"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-10 px-6 py-20 md:grid-cols-[0.9fr_1.1fr] md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative z-10 mx-auto max-w-xl text-center md:mx-0 md:text-left"
        >
          <p className="mb-6 text-[9px] font-medium uppercase tracking-[0.35em] text-[#81786D] sm:text-[10px]">
            Beleza que vem do mar
          </p>

          <h1 className="font-[var(--font-heading)] text-5xl font-medium leading-[1.08] text-[#718FA1] sm:text-6xl lg:text-7xl xl:text-[82px]">
            Joias artesanais
            <br />
            para iluminar
            <br />
            <span className="italic text-[#81786D]">seus dias.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-md text-xs leading-7 text-[#81786D] sm:text-sm md:mx-0">
            Pequenos detalhes feitos à mão, com delicadeza,
            personalidade e a leveza que vem do mar.
          </p>

          <motion.a
            href="#pecas"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#718FA1] px-7 py-4 text-[9px] font-medium uppercase tracking-[0.18em] text-white shadow-md shadow-[#718FA1]/15 transition-colors hover:bg-[#5F7E90]"
          >
            Descobrir peças
            <ArrowRight size={15} strokeWidth={1.5} />
          </motion.a>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="relative mx-auto aspect-[5/4] w-full max-w-[650px] overflow-hidden rounded-[48%_48%_8%_8%/38%_38%_8%_8%] shadow-[0_20px_60px_rgba(113,143,161,0.15)]"
        >
          <img
            src="/images/intro_hero.jpg"
            alt="Joias artesanais em miçangas da Ondina"
            className="h-full w-full object-cover"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#718FA1]/15 via-transparent to-white/10" />

          <span className="absolute bottom-7 left-7 font-[var(--font-heading)] text-xl italic text-white drop-shadow-md">
            feito à mão
          </span>
        </motion.div>
      </div>

      <motion.a
        href="#pecas"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-[8px] uppercase tracking-[0.3em] text-[#81786D] md:block"
      >
        Explore
      </motion.a>
    </section>
  )
}
