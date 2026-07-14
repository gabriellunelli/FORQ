'use client'

import { motion } from 'framer-motion'
import { useScrollReveal, fadeUp, staggerContainer } from './animations'
import { AlertTriangle, UserX, TrendingDown } from 'lucide-react'

const problems = [
  {
    icon: AlertTriangle,
    title: 'Visual que não passa confiança',
    color: '#FF5F57',
    colorBg: 'rgba(255,95,87,0.08)',
    colorBorder: 'rgba(255,95,87,0.2)',
    description: 'Quando o site parece improvisado, o cliente sente insegurança antes mesmo de entender sua oferta. Aparência, clareza e organização contam muito.',
  },
  {
    icon: UserX,
    title: 'Mensagem confusa',
    color: '#FEBC2E',
    colorBg: 'rgba(254,188,46,0.08)',
    colorBorder: 'rgba(254,188,46,0.2)',
    description: 'Muitos sites falam demais e vendem pouco. O visitante precisa entender rapidamente o que você faz, para quem é e qual é o próximo passo.',
  },
  {
    icon: TrendingDown,
    title: 'Experiência travada no celular',
    color: '#7C3AED',
    colorBg: 'rgba(124,58,237,0.08)',
    colorBorder: 'rgba(124,58,237,0.2)',
    description: 'A maior parte dos acessos vem pelo celular. Se a página demora, quebra ou dificulta o contato, você perde oportunidades sem perceber.',
  },
]

export default function WhySection() {
  const { ref, isInView } = useScrollReveal()

  return (
    <section className="relative py-24 lg:py-32" id="solucao">
      {/* Subtle separator glow */}
      <div
        className="absolute inset-x-0 top-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(41,98,255,0.3), transparent)' }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-label justify-center">O Problema</span>
          <h2
            className="text-4xl lg:text-5xl font-bold mb-4 leading-tight"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Seu site pode estar{' '}
            <span className="text-gradient">segurando seu crescimento</span>
          </h2>
          <p className="text-[#8B949E] text-lg leading-relaxed">
            Antes de pedir mais anúncios, seguidores ou indicações, vale garantir que sua página
            está pronta para transformar atenção em conversa.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6"
        >
          {problems.map((prob, i) => (
            <motion.div
              key={prob.title}
              variants={fadeUp}
              custom={i}
              className="card p-7 group cursor-default"
              style={{ '--card-color': prob.color } as React.CSSProperties}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{ background: prob.colorBg, border: `1px solid ${prob.colorBorder}` }}
              >
                <prob.icon size={22} style={{ color: prob.color }} />
              </div>

              {/* Title */}
              <h3
                className="text-xl font-semibold mb-3"
                style={{ fontFamily: 'var(--font-sora)', color: prob.color }}
              >
                {prob.title}
              </h3>

              {/* Desc */}
              <p className="text-[#8B949E] text-sm leading-relaxed">
                {prob.description}
              </p>

              {/* Bottom accent bar */}
              <div
                className="mt-6 h-px w-0 group-hover:w-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, ${prob.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
