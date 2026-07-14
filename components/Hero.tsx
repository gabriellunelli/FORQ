'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { whatsappHref, whatsappLabel } from '@/lib/contact'
import HeroParticles from './HeroParticles'

const projectTypes = ['Sites institucionais', 'Landing pages', 'Portfólios', 'Serviços locais']

export default function Hero() {
  return (
    <section className="hero-section relative isolate flex min-h-screen overflow-hidden px-5 pt-24 sm:px-8 sm:pt-28">
      <HeroParticles />
      <div className="hero-mobile-forge" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center pb-10 pt-8 sm:pb-12 lg:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="section-label justify-center">Design. Tecnologia. Clareza.</p>

          <h1 className="mx-auto mt-6 max-w-[12ch] text-5xl font-medium leading-[0.95] tracking-normal text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Sites que geram confiança.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
            Crio sites e landing pages minimalistas, rápidos e bem organizados para negócios que
            precisam parecer profissionais sem depender de uma agência grande.
          </p>

          <div className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
              {whatsappLabel}
              <MessageCircle size={16} />
            </a>
            <a href="#portfolio" className="btn-outline">
              Ver portfólio
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-16 w-full max-w-5xl border-t border-white/10 pt-7 sm:mt-20 sm:pt-8"
        >
          <p className="mb-5 text-center text-[11px] font-medium uppercase tracking-normal text-white/52">
          Projetos que a FORQ pode construir
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm text-white/50 sm:grid-cols-4">
            {projectTypes.map(item => (
              <div key={item} className="flex min-w-0 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-2.5">
                <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white/70" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
