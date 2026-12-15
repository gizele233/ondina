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
          className="relative mx-auto aspect-[5/4] w-full max-w-[650px] overflow-hidden rounded-[48%_48%_8%_8%/38%_38%_8%_8%] bg-gradient-to-br from-[#FAF8F5] via-[#C2DBEB] to-[#EDE3D3]"
        >
          <motion.div
            animate={{ x: ['-15%', '15%', '-15%'], opacity: [0.25, 0.55, 0.25] }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -left-1/4 top-0 h-full w-2/3 rotate-12 bg-gradient-to-r from-transparent via-white/70 to-transparent blur-2xl"
          />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(255,255,255,0.75),transparent_45%)]" />

          {/* Ondas decorativas */}
          <svg
            viewBox="0 0 650 520"
            fill="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <motion.path
              d="M-30 330 C120 250 180 400 330 310 S520 220 690 300"
              stroke="#FAF8F5"
              strokeWidth="2"
              opacity="0.8"
              animate={{ pathLength: [0.7, 1, 0.7] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path
              d="M-30 370 C120 290 180 440 330 350 S520 260 690 340"
              stroke="#D4B984"
              strokeWidth="1.2"
              opacity="0.65"
            />
            <path
              d="M-30 410 C120 330 180 480 330 390 S520 300 690 380"
              stroke="#FAF8F5"
              strokeWidth="1.5"
              opacity="0.7"
            />
          </svg>

          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute left-1/2 top-[43%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
          >
            <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/80 bg-white/30 shadow-[0_15px_60px_rgba(113,143,161,0.12)] backdrop-blur-md sm:h-40 sm:w-40">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#D4B984]/70 sm:h-32 sm:w-32">
                <span className="font-[var(--font-heading)] text-5xl italic text-[#718FA1] sm:text-6xl">
                  o.
                </span>
              </div>
            </div>
          </motion.div>

          <span className="absolute bottom-[12%] left-[12%] font-[var(--font-heading)] text-lg italic text-[#718FA1]/80">
            feito à mão
          </span>

          <span className="absolute right-[12%] top-[15%] h-3 w-3 rounded-full bg-[#D4B984]" />
          <span className="absolute bottom-[30%] right-[15%] h-2 w-2 rounded-full bg-white shadow-sm" />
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
