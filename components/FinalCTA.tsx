'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { fadeUp, useScrollReveal } from './animations'
import { whatsappHref, whatsappLabel } from '@/lib/contact'

export default function FinalCTA() {
  const { ref, isInView } = useScrollReveal(0.15)

  return (
    <section id="contato" className="section-shell pb-10">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="cta-band relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 text-center sm:px-10 lg:py-24"
        >
          <div className="cta-light" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="section-label justify-center">Próximo passo</p>
            <h2 className="mt-5 text-4xl font-medium leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">
              Pronto para transformar sua presença digital?
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/58 sm:text-base">
              Vamos conversar sobre seu objetivo, seu orçamento e o tipo de site que faz sentido
              para o momento do seu negócio.
            </p>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary mx-auto mt-9">
              {whatsappLabel}
              <MessageCircle size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
