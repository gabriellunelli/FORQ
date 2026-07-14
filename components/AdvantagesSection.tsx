'use client'

import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from './animations'
import { Rocket, PenLine, ShieldCheck } from 'lucide-react'

const advantages = [
  {
    icon: Rocket,
    title: 'Carrega rápido',
    color: '#2962FF',
    colorBg: 'rgba(41,98,255,0.08)',
    colorBorder: 'rgba(41,98,255,0.2)',
    description:
      'Seu site é construído com foco em carregamento rápido, estrutura leve e boa experiência no celular. Velocidade não é detalhe: é parte da confiança.',
    metric: 'Rápido',
    metricLabel: 'Mobile first',
  },
  {
    icon: PenLine,
    title: 'Texto que ajuda a vender',
    color: '#7C3AED',
    colorBg: 'rgba(124,58,237,0.08)',
    colorBorder: 'rgba(124,58,237,0.2)',
    description:
      'Textos e seções organizados para explicar sua oferta com mais clareza, reduzir dúvidas e conduzir o visitante para a próxima ação.',
    metric: 'Clareza',
    metricLabel: 'Oferta direta',
  },
  {
    icon: ShieldCheck,
    title: 'Pronto para publicar',
    color: '#3FB950',
    colorBg: 'rgba(63,185,80,0.08)',
    colorBorder: 'rgba(63,185,80,0.2)',
    description:
      'Boas práticas de estrutura, responsividade e publicação para o site ficar profissional desde o primeiro acesso.',
    metric: 'Seguro',
    metricLabel: 'Boas práticas',
  },
]

export default function AdvantagesSection() {
  const { ref, isInView } = useScrollReveal(0.1)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Separator */}
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.25), transparent)' }} />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-label justify-center">Vantagens</span>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight" style={{ fontFamily: 'var(--font-sora)' }}>
            Vantagens de uma{' '}
            <span className="text-gradient">estrutura profissional</span>
          </h2>
          <p className="text-[#8B949E] text-lg">
            Cada detalhe é pensado para deixar sua marca mais clara, confiável
            e fácil de acionar.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6"
        >
          {advantages.map((adv, i) => (
            <motion.div
              key={adv.title}
              variants={fadeUp}
              custom={i}
              className="card p-7 group relative overflow-hidden"
              whileHover={{ y: -5 }}
            >
              {/* Large metric in background */}
              <div
                className="absolute -top-4 -right-2 text-7xl font-bold opacity-[0.04] select-none pointer-events-none"
                style={{ color: adv.color, fontFamily: 'var(--font-sora)' }}
              >
                {adv.metric}
              </div>

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{ background: adv.colorBg, border: `1px solid ${adv.colorBorder}` }}
              >
                <adv.icon size={22} style={{ color: adv.color }} />
              </div>

              {/* Title */}
              <h3
                className="text-xl font-bold mb-3 text-white"
                style={{ fontFamily: 'var(--font-sora)' }}
              >
                {adv.title}
              </h3>

              {/* Description */}
              <p className="text-[#8B949E] text-sm leading-relaxed mb-5">
                {adv.description}
              </p>

              {/* Metric badge */}
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold"
                style={{
                  background: adv.colorBg,
                  border: `1px solid ${adv.colorBorder}`,
                  color: adv.color,
                  fontFamily: 'var(--font-sora)',
                }}
              >
                {adv.metric}
                <span className="text-xs font-normal text-[#8B949E]">{adv.metricLabel}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
